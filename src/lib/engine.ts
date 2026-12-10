import { TOPIC } from '../data'
import type { ExInstance, Question, TopicRef } from '../data/types'
import { makeRng, newSeed, shuffle } from './rng'
import {
  ActiveSession, DAY, FinalItem, FinalLevel, Mode, SkillKey, Skills, emptySkills, getState, setState, prog,
} from './store'

export const PHASES = ['Diagnosi', 'Micro-lezioni', 'Formulario', 'Esercizi', 'Verifica', 'Riepilogo'] as const

// ── numeri ───────────────────────────────────────────────
const SUPMAP: Record<string, string> = { '⁻': '-', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' }
export function parseNum(raw: string): number | null {
  let s = raw.trim().replace(/\s+/g, '')
  if (!s) return null
  s = s.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + m.split('').map((c) => SUPMAP[c]).join(''))
  s = s.replace(/−/g, '-')
  s = s.replace(/(\d),(\d)/g, '$1.$2').replace(/,/g, '.')
  s = s.replace(/[×x*·]10\^?\(?(-?\d+)\)?/i, 'e$1')
  s = s.replace(/^10\^?\(?(-?\d+)\)?$/, '1e$1')
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null
  const v = Number(s)
  return isFinite(v) ? v : null
}
export const close = (a: number, b: number, tol = 0.03) => (b === 0 ? Math.abs(a) < 1e-9 : Math.abs(a - b) <= Math.abs(b) * tol + 1e-15)

export interface Diagnosis { key: string; msg: string }
function keyFromMsg(m: string): string {
  const s = m.toLowerCase()
  if (/convert|in cm|in grammi|in mmhg|in °c|kelvin|unità|prefiss|in ml|in km|in m |litri/.test(s)) return 'conversione'
  if (/segno|verso|negativ/.test(s)) return 'segno'
  if (/fattore|quadrat|radice|½|metà|doppio|cubo/.test(s)) return 'fattore'
  if (/formula|invertit|scambiat|hai usato|rapporto/.test(s)) return 'formula'
  return 'specifico'
}
export function diagnose(given: number, correct: number, errs: [number, string][] = []): Diagnosis {
  for (const [v, msg] of errs) if (!close(v, correct, 0.005) && close(given, v, 0.02)) return { key: keyFromMsg(msg), msg }
  if (correct !== 0 && given !== 0) {
    const r = given / correct
    const l = Math.log10(Math.abs(r))
    if (Math.abs(l - Math.round(l)) < 0.02 && Math.round(l) !== 0) return { key: 'conversione', msg: `Il tuo risultato differisce di un fattore 10${Math.round(l) > 0 ? '^' : '^'}${Math.round(l)}: è quasi certamente un errore di conversione (prefissi, cm → m, mL → L, g → kg).` }
    if (close(r, -1, 0.02)) return { key: 'segno', msg: 'Il valore è giusto ma il segno è sbagliato: ricontrolla versi e convenzioni.' }
    if (close(r, 2, 0.02) || close(r, 0.5, 0.02)) return { key: 'fattore', msg: 'Sei fuori di un fattore 2: controlla i fattori ½ o 2 nella formula (energia cinetica, ½at², rimbalzi, 2πr…).' }
    if (close(given, correct * correct, 0.02) || close(given * given, correct, 0.02)) return { key: 'fattore', msg: 'Sembra un problema di quadrato o radice quadrata: rileggi la formula.' }
  }
  return { key: 'calcolo', msg: 'Il valore non è corretto. Ricontrolla i dati, le unità e i passaggi intermedi.' }
}

// ── costruzione sessione ─────────────────────────────────
const DIAG_N: Record<Mode, number> = { rapida: 4, standard: 6, completa: 8 }
const FINAL_Q: Record<Mode, number> = { rapida: 4, standard: 5, completa: 7 }

function pickDistinct(qs: Question[], n: number, seed: number): Question[] {
  const sh = shuffle(qs, seed)
  const out: Question[] = []
  const seenC = new Set<string>(); const seenS = new Set<string>()
  for (const q of sh) if (out.length < n && !seenC.has(q.c || '') ) { out.push(q); seenC.add(q.c || ''); seenS.add(q.skill) }
  for (const q of sh) if (out.length < n && !out.includes(q)) out.push(q)
  return out
}

export function buildSession(topicId: string, mode: Mode): ActiveSession {
  const t = TOPIC[topicId]
  const seed = newSeed()
  const nQ = t.questions.length
  const nd = Math.max(3, Math.min(DIAG_N[mode], nQ - 3))
  const diag = pickDistinct(t.questions, nd, seed).map((q) => q.id)
  const ex = t.exercises
  const exPlan: ActiveSession['exPlan'] = []
  if (ex.length) {
    if (mode === 'rapida') exPlan.push({ ex: ex.findIndex((e) => e.level === 'intermedio') >= 0 ? ex.findIndex((e) => e.level === 'intermedio') : 0, seed: seed + 11 })
    else ex.forEach((_, i) => exPlan.push({ ex: i, seed: seed + 11 + i }))
    if (mode === 'completa') exPlan.push({ ex: ex.length - 1, seed: seed + 97 })
  }
  return {
    id: `s${Date.now()}`, topicId, mode, seed, phase: 0, startedAt: Date.now(), ms: 0,
    diag, diagAns: {}, diagDone: false, weak: [], weakFormulas: false,
    exPlan, exIdx: 0, exResults: [], final: [], finalAns: {}, finalDone: false,
  }
}

export function buildFinal(s: ActiveSession): FinalItem[] {
  const t = TOPIC[s.topicId]
  const rest = shuffle(t.questions.filter((q) => !s.diag.includes(q.id)), s.seed + 5)
  const wrongDiag = s.diag.filter((id) => s.diagAns[id] && !s.diagAns[id].ok)
  const rightDiag = s.diag.filter((id) => !wrongDiag.includes(id))
  const pool = [...rest.map((q) => q.id), ...shuffle(wrongDiag, s.seed + 6), ...shuffle(rightDiag, s.seed + 7)]
  // privilegia domande applicative per dimostrare la padronanza
  const want = FINAL_Q[s.mode]
  const chosen: string[] = []
  const byId = (id: string) => t.questions.find((q) => q.id === id)!
  for (const id of pool) if (chosen.length < Math.ceil(want / 2) && byId(id).skill === 'applicazione' && !chosen.includes(id)) chosen.push(id)
  for (const id of pool) if (chosen.length < want && !chosen.includes(id)) chosen.push(id)
  const items: FinalItem[] = chosen.map((id) => ({ t: 'q', id }))
  if (t.exercises.length) {
    const last = t.exercises.length - 1
    items.push({ t: 'x', ex: last, seed: s.seed + 501 })
    if (s.mode === 'completa' && t.exercises.length > 1) items.push({ t: 'x', ex: Math.max(0, last - 1), seed: s.seed + 502 })
  }
  return shuffle(items, s.seed + 9)
}

export function genEx(t: TopicRef, ex: number, seed: number): ExInstance {
  return t.exercises[ex].gen(makeRng(seed))
}

export function finishDiagnosis(s: ActiveSession): ActiveSession {
  const t = TOPIC[s.topicId]
  const wrong = s.diag.filter((id) => !s.diagAns[id]?.ok).map((id) => t.questions.find((q) => q.id === id)!)
  const weak = Array.from(new Set(wrong.map((q) => q.c || '').filter(Boolean)))
  const weakFormulas = wrong.some((q) => q.skill === 'formule' || t.formulas.some((f) => f.id === q.c))
  const score = Math.round(((s.diag.length - wrong.length) / s.diag.length) * 100)
  setState((st) => {
    const p = prog(st, s.topicId)
    return { ...st, progress: { ...st.progress, [s.topicId]: { ...p, diagScore: score, weak, lastReview: Date.now() } } }
  })
  return { ...s, diagDone: true, weak, weakFormulas }
}

export function diagScore(s: ActiveSession) {
  const ok = s.diag.filter((id) => s.diagAns[id]?.ok).length
  return { ok, tot: s.diag.length }
}

function skillOfItem(t: TopicRef, it: FinalItem): SkillKey {
  if (it.t === 'x') return 'risoluzione'
  return t.questions.find((q) => q.id === it.id)!.skill
}

export function scoreFinal(s: ActiveSession): { score: number; level: FinalLevel; skills: Skills; detail: Record<SkillKey, { ok: number; tot: number }> } {
  const t = TOPIC[s.topicId]
  const detail: Record<SkillKey, { ok: number; tot: number }> = { teoria: { ok: 0, tot: 0 }, formule: { ok: 0, tot: 0 }, applicazione: { ok: 0, tot: 0 }, risoluzione: { ok: 0, tot: 0 } }
  s.final.forEach((it, i) => { const k = skillOfItem(t, it); detail[k].tot++; if (s.finalAns[i]?.ok) detail[k].ok++ })
  const skills = emptySkills()
  ;(Object.keys(detail) as SkillKey[]).forEach((k) => { if (detail[k].tot) skills[k] = Math.round((detail[k].ok / detail[k].tot) * 100) })
  // la pratica guidata contribuisce alla capacità risolutiva
  if (s.exResults.length) {
    const practice = Math.round((s.exResults.filter((r) => r.ok && r.attempts === 1).length / s.exResults.length) * 100)
    skills.risoluzione = skills.risoluzione >= 0 ? Math.round(skills.risoluzione * 0.7 + practice * 0.3) : practice
  }
  const tot = s.final.length
  const ok = s.final.filter((_, i) => s.finalAns[i]?.ok).length
  const score = tot ? Math.round((ok / tot) * 100) : 0
  const appTot = detail.applicazione.tot + detail.risoluzione.tot
  const appOk = detail.applicazione.ok + detail.risoluzione.ok
  const applied = appTot ? appOk / appTot : 1
  const solvedOne = detail.risoluzione.tot === 0 || detail.risoluzione.ok > 0
  const level: FinalLevel = score >= 80 && applied >= 0.7 && solvedOne ? 'acq' : score >= 50 ? 'via' : 'non'
  return { score, level, skills, detail }
}

const W: Record<SkillKey, number> = { teoria: 0.2, formule: 0.2, applicazione: 0.3, risoluzione: 0.3 }
export function masteryFrom(sk: Skills): number {
  let num = 0, den = 0
  ;(Object.keys(W) as SkillKey[]).forEach((k) => { if (sk[k] >= 0) { num += sk[k] * W[k]; den += W[k] } })
  return den ? Math.round(num / den) : 0
}

export function commitSession(s: ActiveSession): ActiveSession {
  const t = TOPIC[s.topicId]
  const r = scoreFinal(s)
  const errs: Record<string, number> = {}
  s.exResults.forEach((e) => { if (e.err) errs[e.err] = (errs[e.err] || 0) + 1 })
  s.final.forEach((it, i) => {
    const a = s.finalAns[i]
    if (a && !a.ok) {
      const sk = it.t === 'q' ? t.questions.find((q) => q.id === it.id)!.skill : 'risoluzione'
      const k = a.err || (sk === 'teoria' ? 'teoria' : sk === 'formule' ? 'formula' : sk === 'applicazione' ? 'applicazione' : 'calcolo')
      errs[k] = (errs[k] || 0) + 1
    }
  })
  const wrongFinal = s.final.map((it, i) => (it.t === 'q' && !s.finalAns[i]?.ok ? t.questions.find((q) => q.id === it.id)!.c : '')).filter(Boolean) as string[]
  setState((st) => {
    const p = prog(st, s.topicId)
    const skills = { ...p.skills }
    ;(Object.keys(r.skills) as SkillKey[]).forEach((k) => {
      if (r.skills[k] >= 0) skills[k] = p.skills[k] >= 0 && p.sessions ? Math.round(r.skills[k] * 0.7 + p.skills[k] * 0.3) : r.skills[k]
    })
    const mastery = masteryFrom(skills)
    const errors = { ...p.errors }
    Object.entries(errs).forEach(([k, v]) => { errors[k] = (errors[k] || 0) + v })
    // gli errori recuperati si “raffreddano” quando l’argomento viene acquisito
    if (r.level === 'acq') Object.keys(errors).forEach((k) => { errors[k] = Math.max(0, errors[k] - 2); if (!errors[k]) delete errors[k] })
    return {
      ...st,
      progress: {
        ...st.progress,
        [s.topicId]: {
          ...p, skills, mastery, level: r.level,
          status: r.level === 'acq' ? 'acquired' : r.level === 'via' ? 'consolidate' : 'todo',
          errors, weak: Array.from(new Set(wrongFinal)), lastTest: Date.now(), lastReview: Date.now(), sessions: p.sessions + 1,
        },
      },
      history: [{ id: s.id, topicId: s.topicId, mode: s.mode, start: s.startedAt, ms: s.ms, score: r.score, level: r.level }, ...st.history].slice(0, 100),
    }
  })
  return { ...s, finalDone: true, phase: 5, result: { score: r.score, level: r.level, skills: r.skills } }
}

export function isDue(ts?: number) { return !!ts && Date.now() - ts > 14 * DAY }
export const fmtMin = (ms: number) => { const m = Math.round(ms / 60000); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min` }
export const fmtClock = (ms: number) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }

export function saveActive(s: ActiveSession | null) { setState((st) => ({ ...st, active: s })) }
export function addStudy(ms: number) { setState((st) => ({ ...st, studyMs: st.studyMs + ms, active: st.active ? { ...st.active, ms: st.active.ms + ms } : null })) }
export const getActive = () => getState().active
