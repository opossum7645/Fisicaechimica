import { useSyncExternalStore } from 'react'
import { TOPIC, TOPICS } from '../data'
import type { Subject } from '../data/types'

export type Status = 'todo' | 'consolidate' | 'acquired'
export type Mode = 'rapida' | 'standard' | 'completa'
export type FinalLevel = 'non' | 'via' | 'acq'
export type SkillKey = 'teoria' | 'formule' | 'applicazione' | 'risoluzione'
export type Skills = Record<SkillKey, number> // 0..100, -1 = non misurato

export interface TopicProgress {
  mastery: number
  skills: Skills
  status: Status
  level?: FinalLevel
  errors: Record<string, number>
  weak: string[]
  lastTest?: number
  lastReview?: number
  sessions: number
  diagScore?: number
  simOk: number
  simTot: number
}

export interface SessionLog { id: string; topicId: string; mode: Mode; start: number; ms: number; score: number; level: FinalLevel }

export type FinalItem = { t: 'q'; id: string } | { t: 'x'; ex: number; seed: number }
export interface ExResult { level: string; ok: boolean; attempts: number; err?: string }

export interface ActiveSession {
  id: string
  topicId: string
  mode: Mode
  seed: number
  phase: number // 0 diagnosi · 1 lezioni · 2 formule · 3 esercizi · 4 verifica · 5 riepilogo
  startedAt: number
  ms: number
  diag: string[]
  diagAns: Record<string, { ok: boolean; v: string }>
  diagDone: boolean
  weak: string[]
  weakFormulas: boolean
  exPlan: { ex: number; seed: number; easier?: boolean }[]
  exIdx: number
  exResults: ExResult[]
  final: FinalItem[]
  finalAns: Record<number, { ok: boolean; v: string; err?: string }>
  finalDone: boolean
  result?: { score: number; level: FinalLevel; skills: Skills }
}

export interface SimResult { date: number; subject: Subject | 'mix'; ok: number; tot: number }

export interface State {
  v: 1
  name: string
  theme: 'system' | 'light' | 'dark'
  onboarded: boolean
  progress: Record<string, TopicProgress>
  history: SessionLog[]
  favF: string[]
  favC: string[]
  studyMs: number
  active: ActiveSession | null
  sims: SimResult[]
  /** opzioni (stile esame) o calcolo libero per le risposte numeriche */
  answerMode: 'opzioni' | 'calcolo'
  /** statistiche per domanda (ripetizione dilazionata): box 0–4, viste, errori, ultima volta */
  qs: Record<string, QStat>
  /** autovalutazione rapida per argomento */
  self: Record<string, SelfMark>
  records: { bestPace?: number; bestStreak?: number; lampoCount?: number }
  exams: { date: number; subject: Subject; score: number; ok: number; wrong: number; blank: number }[]
  /** istantanee giornaliere della padronanza per materia (per l’andamento settimanale) */
  mlog: { d: string; m: Partial<Record<Subject, number>> }[]
}
export type SelfMark = 'ok' | 'dubbio' | 'no'
export interface QStat { b: number; n: number; w: number; t: number }

const KEY = 'cram:v1'
const initial = (): State => ({ v: 1, name: '', theme: 'system', onboarded: false, progress: {}, history: [], favF: [], favC: [], studyMs: 0, active: null, sims: [], answerMode: 'opzioni', qs: {}, self: {}, records: {}, exams: [], mlog: [] })

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial()
    const s = JSON.parse(raw)
    if (s && s.v === 1) return { ...initial(), ...s }
  } catch { /* storage non disponibile */ }
  return initial()
}

let state: State = load()
const listeners = new Set<() => void>()
let saveTimer: number | undefined
export let storageOk = true

function persist() {
  window.clearTimeout(saveTimer)
  saveTimer = window.setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true } catch { storageOk = false }
  }, 150)
}

export function getState() { return state }
const rawListeners = new Set<(prev: State, next: State) => void>()
export const subscribeRaw = (l: (prev: State, next: State) => void) => { rawListeners.add(l); return () => { rawListeners.delete(l) } }
export function setState(fn: (s: State) => State) {
  const prev = state
  state = fn(state)
  persist()
  rawListeners.forEach((l) => l(prev, state))
  listeners.forEach((l) => l())
}
/** applica dati arrivati dal cloud */
export function setStateRaw(fn: (s: State) => State) { setState(fn) }
export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb) }, () => sel(state))
}
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* */ } })
}

export const emptySkills = (): Skills => ({ teoria: -1, formule: -1, applicazione: -1, risoluzione: -1 })
export const emptyProgress = (): TopicProgress => ({ mastery: 0, skills: emptySkills(), status: 'todo', errors: {}, weak: [], sessions: 0, simOk: 0, simTot: 0 })
const EMPTY: TopicProgress = Object.freeze(emptyProgress()) as TopicProgress
export const prog = (s: State, id: string): TopicProgress => s.progress[id] || EMPTY

export function updateProgress(id: string, fn: (p: TopicProgress) => TopicProgress) {
  setState((s) => ({ ...s, progress: { ...s.progress, [id]: fn(prog(s, id)) } }))
}

/** registra una risposta (Leitner: giusta → box+1, sbagliata → box 0) */
export const topicOfQ = (qid: string) => qid.replace(/-(q|b|e)\d+$/, '')
export function recordAnswer(qid: string, ok: boolean) {
  setState((s) => {
    const o = s.qs[qid] || { b: 0, n: 0, w: 0, t: 0 }
    return { ...s, qs: { ...s.qs, [qid]: { b: ok ? Math.min(4, o.b + 1) : 0, n: o.n + 1, w: o.w + (ok ? 0 : 1), t: Date.now() } } }
  })
}
const INTERVAL = [0, 1, 3, 7, 16].map((d) => d * 86400000)
/** domanda “da rivedere”: sbagliata e non ancora recuperata, o in scadenza */
export const isDueQ = (st?: QStat) => !!st && (st.b === 0 ? st.w > 0 : Date.now() - st.t > INTERVAL[st.b])
export function wrongTopics(s: State): Record<string, number> {
  const out: Record<string, number> = {}
  for (const [qid, st] of Object.entries(s.qs)) if (st.b === 0 && st.w > 0) { const t = topicOfQ(qid); out[t] = (out[t] || 0) + 1 }
  return out
}
export const setSelf = (id: string, m: SelfMark | null) => setState((s) => { const self = { ...s.self }; if (m) self[id] = m; else delete self[id]; return { ...s, self } })

export const toggleFav = (kind: 'favF' | 'favC', key: string) =>
  setState((s) => ({ ...s, [kind]: s[kind].includes(key) ? s[kind].filter((k) => k !== key) : [key, ...s[kind]] }))

export function resetAll() { setState(() => ({ ...initial(), onboarded: true })) }

export function exportData(): string { return JSON.stringify(state, null, 2) }
export function importData(json: string): boolean {
  try {
    const s = JSON.parse(json)
    if (!s || s.v !== 1 || typeof s.progress !== 'object') return false
    setState(() => ({ ...initial(), ...s }))
    return true
  } catch { return false }
}

// ── derived ──────────────────────────────────────────────
export const DAY = 86400000

export function subjectStats(s: State, subj: Subject) {
  const ts = TOPICS.filter((t) => t.subject === subj)
  let acq = 0, cons = 0, sum = 0
  ts.forEach((t) => { const p = s.progress[t.id]; if (!p) return; if (p.status === 'acquired') acq++; else if (p.status === 'consolidate') cons++; sum += p.mastery })
  return { total: ts.length, acq, cons, mastery: ts.length ? Math.round(sum / ts.length) : 0 }
}

const dayKey = (t = Date.now()) => new Date(t).toISOString().slice(0, 10)
/** registra (al massimo una volta per modifica) la padronanza di oggi per ogni materia */
export function logMastery() {
  const s = getState()
  const m: Partial<Record<Subject, number>> = {}
  for (const k of ['fis', 'chim', 'bio'] as Subject[]) m[k] = subjectStats(s, k).mastery
  const d = dayKey()
  const last = s.mlog[s.mlog.length - 1]
  if (last && last.d === d && JSON.stringify(last.m) === JSON.stringify(m)) return
  if (!last && Object.values(m).every((v) => !v)) return
  setState((x) => ({ ...x, mlog: [...x.mlog.filter((e) => e.d !== d), { d, m }].slice(-60) }))
}
/** variazione di padronanza della materia negli ultimi 7 giorni (punti percentuali) */
export function weeklyDelta(s: State, subj: Subject): number {
  const now = subjectStats(s, subj).mastery
  const cutoff = dayKey(Date.now() - 7 * 864e5)
  const before = [...s.mlog].reverse().find((e) => e.d <= cutoff) || s.mlog.find((e) => e.d >= cutoff && e.d < dayKey())
  return now - (before?.m[subj] ?? 0)
}

export interface Gap { topicId: string; priority: number; reasons: string[] }
const ERR_LABEL: Record<string, string> = {
  conversione: 'conversioni di unità', segno: 'segni e versi', fattore: 'fattori numerici (½, 2, quadrati, radici)', formula: 'scelta della formula',
  testo: 'interpretazione del testo', calcolo: 'calcoli', applicazione: 'applicazione dei concetti', teoria: 'concetti teorici', specifico: 'errori tipici dell’argomento',
}
export const errLabel = (k: string) => ERR_LABEL[k] || k

export function gaps(s: State): Gap[] {
  const out: Gap[] = []
  const wt = wrongTopics(s)
  const ids = new Set([...Object.keys(s.progress), ...Object.keys(s.self), ...Object.keys(wt)])
  for (const id of ids) {
    if (!TOPIC[id]) continue
    const p = prog(s, id)
    const reasons: string[] = []
    let pr = 0
    const me = s.self[id]
    if (me === 'no') { pr += 70; reasons.push('Segnata da te: non la so') }
    if (me === 'dubbio') { pr += 35; reasons.push('Segnata da te: incerto') }
    if (wt[id]) { pr += 12 * wt[id]; reasons.push(`${wt[id]} ${wt[id] === 1 ? 'domanda sbagliata' : 'domande sbagliate'} da ripetere`) }
    const touched = p.sessions > 0 || (p.diagScore !== undefined && p.diagScore < 80) || p.simTot > 0
    if (touched && p.status !== 'acquired' && !(me === 'ok' && !p.sessions)) { pr += 100 - p.mastery; reasons.push(p.level === 'via' ? 'In via di acquisizione' : p.sessions ? 'Non ancora acquisito' : 'Diagnosi con lacune') }
    const sk = p.skills
    if (sk.applicazione >= 0 && sk.applicazione < 60) { pr += 15; reasons.push('Applicazione debole') }
    if (sk.risoluzione >= 0 && sk.risoluzione < 60) { pr += 15; reasons.push('Esercizi da rinforzare') }
    if (sk.formule >= 0 && sk.formule < 60) { pr += 10; reasons.push('Formule da memorizzare') }
    const topErr = Object.entries(p.errors).sort((a, b) => b[1] - a[1])[0]
    if (topErr && topErr[1] >= 2) { pr += topErr[1] * 4; reasons.push(`Errori ricorrenti: ${errLabel(topErr[0])}`) }
    if (p.simTot >= 2 && p.simOk / p.simTot < 0.6) { pr += 10; reasons.push('Errori in simulazione') }
    if (p.status === 'acquired' && p.lastReview && Date.now() - p.lastReview > 14 * DAY) { pr += 20; reasons.push('Da ripassare (oltre 14 giorni)') }
    if (me === 'ok' && !wt[id] && p.status !== 'acquired' && !p.sessions) continue
    if (reasons.length) out.push({ topicId: id, priority: Math.round(pr), reasons })
  }
  return out.sort((a, b) => b.priority - a.priority)
}

export function recommended(s: State): { topicId: string; why: string } | null {
  const g = gaps(s)[0]
  if (g) return { topicId: g.topicId, why: g.reasons[0] }
  // prossimo argomento non studiato, alternando materia dell’ultima sessione
  const lastSubj = s.history[0] ? TOPIC[s.history[0].topicId]?.subject : undefined
  const order = lastSubj ? [...TOPICS.filter((t) => t.subject === lastSubj), ...TOPICS.filter((t) => t.subject !== lastSubj)] : TOPICS
  const next = order.find((t) => !s.progress[t.id] || s.progress[t.id].status === 'todo')
  return next ? { topicId: next.id, why: s.history.length ? 'Prossimo argomento del programma' : 'Inizia dal primo argomento' } : null
}

export const statusOf = (s: State, id: string): Status => s.progress[id]?.status || 'todo'
export const STATUS_LABEL: Record<Status, string> = { todo: 'Da studiare', consolidate: 'Da consolidare', acquired: 'Acquisito' }
export const LEVEL_LABEL: Record<FinalLevel, string> = { non: 'Non acquisito', via: 'In via di acquisizione', acq: 'Acquisito' }
export const MODE_INFO: Record<Mode, { label: string; min: number; desc: string }> = {
  rapida: { label: 'Rapida', min: 15, desc: 'Diagnosi breve, concetti indispensabili, formule chiave, 1 esercizio, verifica rapida.' },
  standard: { label: 'Standard', min: 30, desc: 'Diagnosi, micro-lezioni sulle lacune, formulario, 3 esercizi graduati, verifica.' },
  completa: { label: 'Completa', min: 60, desc: 'Diagnosi approfondita, prerequisiti, tutte le micro-lezioni, esercizi extra, verifica estesa.' },
}
