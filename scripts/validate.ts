import katex from 'katex'
import { TOPICS, UNITS } from '../src/data'
import { makeRng } from '../src/lib/rng'
import { close, parseNum } from '../src/lib/engine'

let errors = 0, warns = 0
const err = (m: string) => { errors++; console.log('ERR ', m) }
const warn = (m: string) => { warns++; console.log('warn', m) }

function checkTex(s: string, where: string) {
  if (typeof s !== 'string') return err(`${where}: non è una stringa`)
  const n = (s.match(/\$/g) || []).length
  if (n % 2) return err(`${where}: numero dispari di $ → ${s.slice(0, 80)}`)
  for (const m of s.matchAll(/\$([^$]+)\$/g)) {
    try { katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' }) } catch (e: any) { err(`${where}: KaTeX ${e.message.slice(0, 90)} in “${m[1]}”`) }
  }
}
const ids = new Set<string>()
for (const u of UNITS) if (!u.topics.length) warn(`unità ${u.id} senza argomenti`)
import { FILL } from '../src/data/fill'
for (const k of Object.keys(FILL)) if (!TOPICS.some((t) => t.id === k)) err(`FILL: argomento inesistente ${k}`)
for (const t of TOPICS) {
  if (!t.questions.some((q) => q.fill)) warn(`${t.id}: nessun completamento`)
  if (!t.lesson?.length) err(`${t.id}: manca la teoria completa`)
  for (const [i, l] of (t.lesson || []).entries()) {
    if (!l.h || !l.b || l.b.length < 80) err(`${t.id}/lesson${i}: sezione vuota o troppo corta`)
    checkTex(l.h, `${t.id}/lesson${i}.h`); checkTex(l.b, `${t.id}/lesson${i}`)
    for (const m of l.b.matchAll(/^\s*\$\$(.+)\$\$\s*$/gm)) { try { katex.renderToString(m[1], { throwOnError: true, displayMode: true, strict: 'ignore' }) } catch (e: any) { err(`${t.id}/lesson${i}: display ${e.message.slice(0, 80)}`) } }
    if (/\|/.test(l.b)) for (const row of l.b.split('\n').filter((r) => r.trim().startsWith('|'))) { const cells = row.trim().replace(/^\||\|$/g, '').split('|'); const head = l.b.split('\n').find((r) => r.trim().startsWith('|'))!.trim().replace(/^\||\|$/g, '').split('|'); if (cells.length !== head.length) err(`${t.id}/lesson${i}: riga di tabella con ${cells.length} celle invece di ${head.length}: ${row.slice(0, 60)}`) }
  }
  if (ids.has(t.id)) err(`id duplicato ${t.id}`); ids.add(t.id)
  if (t.concepts.length < 2) warn(`${t.id}: solo ${t.concepts.length} concetti`)
  if (t.questions.length < 7) warn(`${t.id}: solo ${t.questions.length} domande`)
  const cids = new Set([...t.concepts.map((c) => c.id), ...t.formulas.map((f) => f.id)])
  for (const p of t.prereq || []) if (!TOPICS.some((x) => x.id === p)) err(`${t.id}: prereq inesistente ${p}`)
  for (const c of t.concepts) for (const k of ['know', 'why', 'rule', 'deep', 'error'] as const) { if (!c[k]) err(`${t.id}/${c.id}: campo ${k} vuoto`); checkTex(c[k], `${t.id}/${c.id}.${k}`) }
  for (const f of t.formulas) {
    try { katex.renderToString(f.tex, { throwOnError: true, displayMode: true }) } catch (e: any) { err(`${t.id}/${f.id}: tex ${e.message.slice(0, 80)}`) }
    for (const v of f.vars) { try { katex.renderToString(v.s, { throwOnError: true }) } catch (e: any) { err(`${t.id}/${f.id}: var ${v.s}`) } }
    for (const k of ['when', 'recognize', 'isolate', 'example', 'pitfalls'] as const) checkTex(f[k], `${t.id}/${f.id}.${k}`)
  }
  const skills = new Set<string>()
  for (const q of t.questions) {
    skills.add(q.skill)
    checkTex(q.q, q.id); checkTex(q.exp, q.id + '.exp')
    if (q.c && !cids.has(q.c)) err(`${q.id}: riferimento a concetto inesistente “${q.c}”`)
    if (q.opts) {
      if (q.opts.length < 3) warn(`${q.id}: poche opzioni`)
      if (new Set(q.opts).size !== q.opts.length) err(`${q.id}: opzioni duplicate`)
      q.opts.forEach((o, i) => checkTex(o, `${q.id}.opt${i}`))
    } else if (q.num) {
      if (!isFinite(q.num.v)) err(`${q.id}: valore non finito`)
      const shown = q.num.v
      if (parseNum(String(shown)) === null) err(`${q.id}: risposta non parsabile`)
    } else if (q.fill) {
      if (!q.q.includes('____')) err(`${q.id}: completamento senza ____`)
      if (q.fill.some((a) => a.trim().split(/\s+/).length > 2)) warn(`${q.id}: risposta lunga`)
    } else err(`${q.id}: né opzioni né numero`)
  }
  if (!skills.has('applicazione')) warn(`${t.id}: nessuna domanda di applicazione`)
  if (t.exercises.length < 2) warn(`${t.id}: ${t.exercises.length} esercizi`)
  t.exercises.forEach((ex, ei) => {
    for (let s = 1; s <= 60; s++) {
      const w = `${t.id}/ex${ei}(${ex.level})#${s}`
      let inst
      try { inst = ex.gen(makeRng(s * 7919)) } catch (e: any) { err(`${w}: eccezione ${e.message}`); break }
      checkTex(inst.text, w + '.text'); inst.steps.forEach((x, i) => checkTex(x, `${w}.step${i}`)); checkTex(inst.hint, w + '.hint')
      inst.ask.forEach((x, i) => checkTex(x, `${w}.ask${i}`)); inst.formula.forEach((x, i) => checkTex(x, `${w}.f${i}`))
      if (new Set(inst.ask).size !== inst.ask.length || new Set(inst.formula).size !== inst.formula.length) err(`${w}: opzioni duplicate`)
      if (inst.ans.kind === 'num') {
        if (!isFinite(inst.ans.v)) err(`${w}: risposta non valida ${inst.ans.v}`)
        for (const [v, m] of inst.errs || []) { if (!isFinite(v)) err(`${w}: errore tipico non finito (${m})`) ; checkTex(m, w + '.err') }
      } else {
        if (new Set(inst.ans.opts).size !== inst.ans.opts.length) err(`${w}: opzioni risposta duplicate`)
        inst.ans.opts.forEach((x, i) => checkTex(x, `${w}.ans${i}`))
      }
      if (/NaN|undefined|Infinity/.test(inst.text + inst.steps.join())) err(`${w}: testo con NaN/undefined`)
    }
  })
}
// opzioni numeriche
import { numOptions } from '../src/lib/answers'
let optFail = 0
for (const t of TOPICS) {
  for (const q of t.questions) if (q.num) { const o = numOptions(q.num.v, [], q.num.tol, 7); if (o.length !== 5 || o.filter((x) => x.ok).length !== 1 || new Set(o.map((x) => x.label)).size !== 5) { optFail++; err(`${q.id}: opzioni numeriche ${o.map((x) => x.label).join(' | ')}`) } }
  t.exercises.forEach((ex, ei) => { for (let s = 1; s <= 40; s++) { const i = ex.gen(makeRng(s * 7919)); if (i.ans.kind === 'num') { const o = numOptions(i.ans.v, i.errs, i.ans.tol ?? 0.03, s); if (o.length !== 5 || o.filter((x) => x.ok).length !== 1 || new Set(o.map((x) => x.label)).size !== 5) { optFail++; if (optFail < 15) err(`${t.id}/ex${ei}: opzioni ${o.map((x) => x.label).join(' | ')} (v=${i.ans.v})`) } } } })
}
// parser
const cases: [string, number][] = [['2,5', 2.5], ['3e-4', 3e-4], ['1,2×10^-3', 1.2e-3], ['1.2*10^5', 1.2e5], ['5 × 10⁻⁹', 5e-9], ['-0,7', -0.7], ['10^-7', 1e-7]]
for (const [s, v] of cases) { const p = parseNum(s); if (p === null || !close(p, v, 1e-9)) err(`parseNum(${s}) = ${p}`) }
console.log(`\n${TOPICS.length} argomenti, ${TOPICS.reduce((a, t) => a + t.questions.length, 0)} domande, ${TOPICS.reduce((a, t) => a + t.formulas.length, 0)} formule, ${TOPICS.reduce((a, t) => a + t.exercises.length, 0)} esercizi`)
console.log(`${errors} errori, ${warns} avvisi`)
;(globalThis as any).process.exit(errors ? 1 : 0)
