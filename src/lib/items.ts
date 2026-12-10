import { TOPIC } from '../data'
import type { Question, Subject, TopicRef } from '../data/types'
import { fmt } from '../data/dsl'
import { numOptions } from './answers'
import { genEx } from './engine'
import { makeRng, shuffle } from './rng'

/** Un quesito pronto da mostrare: a opzioni (stile esame) o a completamento. */
export interface Item {
  key: string
  topicId: string
  qid?: string
  text: string
  kind: 'opt' | 'fill'
  opts?: string[]
  correct?: number
  answers?: string[]
  exp: string
  solution: string
  tag: string
}

export function itemFromQ(q: Question, topicId: string, seed: number): Item {
  const base = { key: q.id, topicId, qid: q.id, text: q.q, exp: q.exp }
  if (q.fill) return { ...base, kind: 'fill', answers: q.fill, solution: q.fill[0].toUpperCase(), tag: 'Completamento' }
  if (q.num) {
    const o = numOptions(q.num.v, [], q.num.tol, seed)
    const u = q.num.u ? ` ${q.num.u}` : ''
    return { ...base, kind: 'opt', opts: o.map((x) => x.label + u), correct: o.findIndex((x) => x.ok), solution: fmt(q.num.v) + u, tag: 'Calcolo' }
  }
  const sh = shuffle(q.opts!.map((o, i) => ({ o, i })), seed)
  return { ...base, kind: 'opt', opts: sh.map((x) => x.o), correct: sh.findIndex((x) => x.i === 0), solution: q.opts![0], tag: q.skill === 'teoria' ? 'Teoria' : q.skill === 'formule' ? 'Formule' : 'Applicazione' }
}

export function itemFromEx(t: TopicRef, ex: number, seed: number): Item {
  const inst = genEx(t, ex, seed)
  const base = { key: `${t.id}-x${ex}-${seed}`, topicId: t.id, text: inst.text, exp: inst.steps.join(' → '), tag: 'Esercizio' }
  if (inst.ans.kind === 'num') {
    const o = numOptions(inst.ans.v, inst.errs, inst.ans.tol ?? 0.03, seed)
    const u = inst.ans.u ? ` ${inst.ans.u}` : ''
    return { ...base, kind: 'opt', opts: o.map((x) => x.label + u), correct: o.findIndex((x) => x.ok), solution: fmt(inst.ans.v) + u }
  }
  const sh = shuffle(inst.ans.opts.map((o, i) => ({ o, i })), seed)
  return { ...base, kind: 'opt', opts: sh.map((x) => x.o), correct: sh.findIndex((x) => x.i === 0), solution: inst.ans.opts[0] }
}

/** Domande di un argomento ordinate per utilità nel ripasso veloce */
export function pickQuestions(t: TopicRef, n: number, seed: number, prefer: (q: Question) => number = () => 0): Question[] {
  return shuffle(t.questions, seed).map((q, i) => ({ q, s: prefer(q) * 100 - i })).sort((a, b) => b.s - a.s).slice(0, n).map((x) => x.q)
}

/** Prova d’esame nel formato ufficiale: 21 a risposta multipla + 10 a completamento */
export function buildExam(subject: Subject, seed: number, topicIds?: string[]): Item[] {
  const r = makeRng(seed)
  const topics = (topicIds?.length ? topicIds.map((id) => TOPIC[id]) : Object.values(TOPIC).filter((t) => t.subject === subject)).filter(Boolean)
  const order = shuffle(topics, seed)
  const used = new Set<string>()
  const fill: Item[] = []
  const mc: Item[] = []
  let i = 0
  while ((fill.length < 10 || mc.length < 21) && i < 400) {
    const t = order[i % order.length]; i++
    if (fill.length < 10 && i % 3 === 0) {
      const q = shuffle(t.questions.filter((x) => x.fill && !used.has(x.id)), seed + i)[0]
      if (q) { used.add(q.id); fill.push(itemFromQ(q, t.id, seed + i)); continue }
    }
    if (mc.length < 21) {
      if (t.exercises.length && r.next() < 0.35) { const ex = r.int(0, t.exercises.length - 1); const k = `${t.id}-x${ex}`; if (!used.has(k)) { used.add(k); mc.push(itemFromEx(t, ex, seed + i)); continue } }
      const q = shuffle(t.questions.filter((x) => !x.fill && !used.has(x.id)), seed + i)[0]
      if (q) { used.add(q.id); mc.push(itemFromQ(q, t.id, seed + i)) }
    } else {
      const q = shuffle(t.questions.filter((x) => x.fill && !used.has(x.id)), seed + i)[0]
      if (q) { used.add(q.id); fill.push(itemFromQ(q, t.id, seed + i)) }
    }
  }
  return [...mc.slice(0, 21), ...fill.slice(0, 10)]
}
