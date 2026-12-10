import { fmt } from '../data/dsl'
import { makeRng, shuffle } from './rng'
import { close } from './engine'

export interface NumOpt { v: number; label: string; ok: boolean }

/** 5 opzioni numeriche in stile esame: la corretta + errori tipici + distrattori plausibili, in ordine crescente */
export function numOptions(v: number, errs: [number, string][] = [], tol = 0.03, seed = 1): NumOpt[] {
  const out: number[] = [v]
  const same = (a: number, b: number) => close(a, b, Math.max(0.03, tol * 1.5)) || fmt(a) === fmt(b)
  const add = (c: number) => { if (isFinite(c) && !out.some((o) => same(o, c)) && !(v > 0 && c <= 0 && Math.abs(v) > 1e-9 && tol > 0.002)) out.push(c) }
  errs.forEach(([e]) => add(e))
  const r = makeRng(seed)
  const isInt = Number.isInteger(v) && tol <= 0.002
  const isLogLike = !isInt && tol <= 0.012
  let pool: number[]
  if (isInt) pool = [v + 1, v - 1, v + 2, v - 2, v + 3, v + 4, v + 5, v * 2, Math.round(v / 2)].filter((c) => c >= 0 || v < 0)
  else if (isLogLike) pool = [v + 1, v - 1, v + 0.5, v - 0.5, v + 2, v - 2, 14 - v].map((c) => Math.round(c * 100) / 100)
  else pool = [v * 10, v / 10, v * 2, v / 2, v * 100, v / 100, v * 4, v / 4, Math.sqrt(Math.abs(v)), v * v, v * 3, v / 3]
  shuffle(pool, seed).forEach((c) => { if (out.length < 5) add(c) })
  let k = 1
  while (out.length < 5 && k < 20) { add(v * (1 + 0.25 * k * (r.next() > 0.5 ? 1 : -1))); k++ }
  return out.sort((a, b) => a - b).map((c) => ({ v: c, label: fmt(c), ok: c === v }))
}

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`´"“”.,;:!?()\[\]]/g, '').replace(/\s+/g, ' ').trim()
function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return d[a.length][b.length]
}
/** 'ok' esatta, 'typo' accettata con un errore di battitura, 'no' sbagliata */
const asNum = (s: string): number | null => {
  const t = s.trim().replace(/\s/g, '').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(',', '.')
  return /^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(t) ? Number(t) : null
}
export function checkFill(input: string, answers: string[]): 'ok' | 'typo' | 'no' {
  const n = asNum(input)
  if (n !== null && answers.some((a) => asNum(a) !== null)) return answers.some((a) => { const m = asNum(a); return m !== null && Math.abs(m - n) <= Math.abs(m) * 1e-6 + 1e-12 }) ? 'ok' : 'no'
  const x = norm(input)
  if (!x) return 'no'
  const accepted = answers.map(norm)
  if (accepted.includes(x)) return 'ok'
  if (x.length >= 6 && accepted.some((a) => a.length >= 6 && lev(a, x) <= 1)) return 'typo'
  return 'no'
}
