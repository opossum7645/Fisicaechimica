import type { Formula, Subject, TopicRef, Unit } from './types'
import { fis1 } from './fis1'
import { fis2 } from './fis2'
import { fis3 } from './fis3'
import { fis4 } from './fis4'
import { fis5 } from './fis5'
import { fis6 } from './fis6'
import { fis7 } from './fis7'
import { chim1 } from './chim1'
import { chim2 } from './chim2'
import { chim3 } from './chim3'
import { chim4 } from './chim4'
import { chim5 } from './chim5'
import { chim6 } from './chim6'
import { chim7 } from './chim7'
import { FILL } from './fill'
import type { Topic } from './types'

// aggiunge i completamenti a ogni argomento
const withFill = (ts: Topic[]): Topic[] => ts.map((t) => ({ ...t, questions: [...t.questions, ...(FILL[t.id] || []).map((q, i) => ({ ...q, id: `${t.id}-b${i}` }))] }))

export const SUBJECTS: Record<Subject, { name: string; full: string }> = {
  fis: { name: 'Fisica', full: 'Fisica' },
  chim: { name: 'Chimica', full: 'Chimica e Propedeutica Biochimica' },
}

export const UNITS: Unit[] = [
  { id: 'fis-1', subject: 'fis', n: 1, title: 'Introduzione ai metodi della fisica', topics: withFill(fis1) },
  { id: 'fis-2', subject: 'fis', n: 2, title: 'Meccanica', topics: withFill(fis2) },
  { id: 'fis-3', subject: 'fis', n: 3, title: 'Meccanica dei fluidi', topics: withFill(fis3) },
  { id: 'fis-4', subject: 'fis', n: 4, title: 'Onde meccaniche', topics: withFill(fis4) },
  { id: 'fis-5', subject: 'fis', n: 5, title: 'Termodinamica', topics: withFill(fis5) },
  { id: 'fis-6', subject: 'fis', n: 6, title: 'Elettricità e magnetismo', topics: withFill(fis6) },
  { id: 'fis-7', subject: 'fis', n: 7, title: 'Fisica delle radiazioni', topics: withFill(fis7) },
  { id: 'chim-1', subject: 'chim', n: 1, title: 'Atomo, legami, stati della materia e termodinamica', topics: withFill(chim1) },
  { id: 'chim-2', subject: 'chim', n: 2, title: 'Miscele, soluzioni e proprietà colligative', topics: withFill(chim2) },
  { id: 'chim-3', subject: 'chim', n: 3, title: 'Reazioni chimiche, cinetica ed equilibrio', topics: withFill(chim3) },
  { id: 'chim-4', subject: 'chim', n: 4, title: 'Acidi, basi, pH, tamponi e redox', topics: withFill(chim4) },
  { id: 'chim-5', subject: 'chim', n: 5, title: 'Carbonio, idrocarburi e reattività organica', topics: withFill(chim5) },
  { id: 'chim-6', subject: 'chim', n: 6, title: 'Gruppi funzionali e isomerie', topics: withFill(chim6) },
  { id: 'chim-7', subject: 'chim', n: 7, title: 'Amminoacidi, proteine, carboidrati, lipidi e acidi nucleici', topics: withFill(chim7) },
]

export const TOPICS: TopicRef[] = UNITS.flatMap((u) => u.topics.map((t) => ({ ...t, unitId: u.id, unitN: u.n, unitTitle: u.title, subject: u.subject })))
export const TOPIC: Record<string, TopicRef> = Object.fromEntries(TOPICS.map((t) => [t.id, t]))
export const unitsOf = (s: Subject) => UNITS.filter((u) => u.subject === s)
export const topicsOf = (s: Subject) => TOPICS.filter((t) => t.subject === s)

export interface FormulaRef extends Formula { key: string; topicId: string }
export const FORMULAS: FormulaRef[] = TOPICS.flatMap((t) => t.formulas.map((f) => ({ ...f, key: `${t.id}/${f.id}`, topicId: t.id })))
export const FORMULA: Record<string, FormulaRef> = Object.fromEntries(FORMULAS.map((f) => [f.key, f]))

export interface SearchItem { kind: 'topic' | 'sub' | 'formula' | 'concept'; label: string; detail: string; topicId: string; key?: string; hay: string }
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\$[^$]*\$/g, ' ')
export const SEARCH: SearchItem[] = TOPICS.flatMap((t) => {
  const where = `${SUBJECTS[t.subject].name} · U${t.unitN}`
  return [
    { kind: 'topic' as const, label: t.title, detail: `${where} · ${t.unitTitle}`, topicId: t.id, hay: norm(`${t.title} ${t.unitTitle}`) },
    ...t.syl.map((s) => ({ kind: 'sub' as const, label: s, detail: `${where} · ${t.title}`, topicId: t.id, hay: norm(s) })),
    ...t.formulas.map((f) => ({ kind: 'formula' as const, label: f.name, detail: `${where} · ${t.title}`, topicId: t.id, key: `${t.id}/${f.id}`, hay: norm(f.name) })),
    ...t.concepts.map((c) => ({ kind: 'concept' as const, label: c.title, detail: `${where} · ${t.title}`, topicId: t.id, key: `${t.id}/${c.id}`, hay: norm(c.title) })),
  ]
})
export function search(query: string, limit = 30): SearchItem[] {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const res = SEARCH.filter((it) => words.every((w) => it.hay.includes(w)))
  const rank = { topic: 0, sub: 1, formula: 2, concept: 3 }
  return res.sort((a, b) => rank[a.kind] - rank[b.kind]).slice(0, limit)
}
