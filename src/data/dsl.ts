import type { Concept, Exercise, ExInstance, Formula, Level, Question, Rng, Skill, Topic } from './types'

/** Concept: know / why / rule / deep / error */
export const c = (id: string, title: string, level: Level, know: string, why: string, rule: string, deep: string, error: string): Concept =>
  ({ id, title, level, know, why, rule, deep, error })

/** Formula. vars: "TeX|meaning|unit;TeX|meaning|unit" */
export const f = (id: string, name: string, tex: string, vars: string, when: string, recognize: string, isolate: string, example: string, pitfalls: string): Formula => ({
  id, name, tex,
  vars: vars.split(';').filter(Boolean).map((v) => { const [s, m, u] = v.split('|'); return { s: s.trim(), m: (m || '').trim(), u: (u || '').trim() } }),
  when, recognize, isolate, example, pitfalls,
})

/** Multiple choice; opts[0] is correct */
export const q = (skill: Skill, cid: string, text: string, opts: string[], exp: string): Question =>
  ({ id: '', skill, c: cid, q: text, opts, exp })

/** Numeric question; tol = relative tolerance */
export const n = (skill: Skill, cid: string, text: string, v: number, u: string, exp: string, tol = 0.03): Question =>
  ({ id: '', skill, c: cid, q: text, num: { v, u, tol }, exp })

/** Sezione di teoria completa */
export const L = (h: string, b: string) => ({ h, b })

/** Completamento con una parola: usa ____ nel testo per lo spazio vuoto */
export const b = (skill: Skill, cid: string, text: string, answers: string[], exp: string): Question =>
  ({ id: '', skill, c: cid, q: text, fill: answers, exp })

export const x = (level: Exercise['level'], title: string, gen: (r: Rng) => ExInstance): Exercise => ({ level, title, gen })

export const T = (id: string, title: string, syl: string[], body: { prereq?: string[]; concepts: Concept[]; formulas?: Formula[]; questions: Question[]; exercises?: Exercise[]; lesson?: { h: string; b: string }[] }): Topic => ({
  id, title, syl,
  prereq: body.prereq,
  concepts: body.concepts,
  formulas: body.formulas || [],
  questions: body.questions.map((qq, i) => ({ ...qq, id: `${id}-q${i}` })),
  exercises: body.exercises || [],
  lesson: body.lesson,
})

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }

/** Italian number formatting with sig significant digits; scientific notation outside [1e-3, 1e5) */
export function fmt(v: number, sig = 3): string {
  if (!isFinite(v)) return '—'
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e5 || a < 1e-3) {
    const e = Math.floor(Math.log10(a))
    let m = v / Math.pow(10, e)
    m = parseFloat(m.toPrecision(sig))
    if (Math.abs(m) >= 10) { m = m / 10; return `${String(parseFloat(m.toPrecision(sig))).replace('.', ',')} × 10${String(e + 1).split('').map((ch) => SUP[ch]).join('')}` }
    return `${String(m).replace('.', ',')} × 10${String(e).split('').map((ch) => SUP[ch]).join('')}`
  }
  const p = parseFloat(v.toPrecision(sig))
  return String(p).replace('.', ',')
}

/** round helper for generated data */
export const r2 = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d

export const g = 9.8
