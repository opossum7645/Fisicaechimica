export type Subject = 'fis' | 'chim' | 'bio'

/** Sezione della teoria completa di un argomento. Testo: paragrafi separati da riga vuota, elenchi con “• ”, **grassetto**, $TeX$. */
export interface LessonSec { h: string; b: string }
export type Level = 'must' | 'useful' | 'extra'
export type Skill = 'teoria' | 'formule' | 'applicazione'

export interface Concept {
  id: string
  title: string
  level: Level
  know: string
  why: string
  rule: string
  deep: string
  error: string
}

export interface FVar { s: string; m: string; u: string }

export interface Formula {
  id: string
  name: string
  tex: string
  vars: FVar[]
  when: string
  recognize: string
  isolate: string
  example: string
  pitfalls: string
}

/** Multiple choice: opts[0] is the correct one (shuffled at runtime). Numeric: num is set. */
export interface Question {
  id: string
  skill: Skill
  c?: string
  q: string
  opts?: string[]
  num?: { v: number; u: string; tol: number }
  /** completamento: parole accettate (la prima è quella “canonica”) */
  fill?: string[]
  exp: string
}

export type Answer =
  | { kind: 'num'; v: number; u: string; tol?: number }
  | { kind: 'mcq'; opts: string[] }

export interface ExInstance {
  text: string
  /** first = correct: what is being asked / which data matter */
  ask: string[]
  /** first = correct formula / principle */
  formula: string[]
  ans: Answer
  steps: string[]
  hint: string
  /** known wrong values with a diagnosis of the error */
  errs?: [number, string][]
}

export interface Rng {
  next(): number
  int(a: number, b: number): number
  pick<T>(a: readonly T[]): T
  /** random value in [a,b] rounded to step */
  f(a: number, b: number, step: number): number
}

export interface Exercise {
  level: 'base' | 'intermedio' | 'esame'
  title: string
  gen: (r: Rng) => ExInstance
}

export interface Topic {
  id: string
  title: string
  syl: string[]
  prereq?: string[]
  concepts: Concept[]
  formulas: Formula[]
  questions: Question[]
  exercises: Exercise[]
  lesson?: LessonSec[]
}

export interface Unit {
  id: string
  subject: Subject
  n: number
  title: string
  topics: Topic[]
}

/** Topic enriched with location */
export interface TopicRef extends Topic {
  unitId: string
  unitN: number
  unitTitle: string
  subject: Subject
}
