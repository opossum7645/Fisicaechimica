import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, CheckCircle2, Clock, Eye, EyeOff, Flag, Home as HomeIcon, Layers, RotateCcw, Sparkles, Target, X } from 'lucide-react'
import { Bar, Btn, Card, Empty, Pill, Toggle, cx, go } from '../components/ui'
import { ConceptCard, Lesson, FormulaCard, GuidedExercise, QuestionView, SoloExercise } from '../components/content'
import { Rich, Tex } from '../lib/math'
import { SUBJECTS, TOPIC } from '../data'
import { LEVEL_LABEL, MODE_INFO, SkillKey, recommended, useStore, getState } from '../lib/store'
import { PHASES, addStudy, buildFinal, commitSession, diagScore, fmtClock, fmtMin, genEx, finishDiagnosis, saveActive, scoreFinal, buildSession } from '../lib/engine'
import { hash } from '../lib/rng'
import { SKILL_LABEL } from './TopicPage'
import type { ActiveSession } from '../lib/store'

export default function Session() {
  const a = useStore((s) => s.active)
  if (!a || !TOPIC[a.topicId]) {
    return (
      <div className="mx-auto max-w-md px-4 pt-24">
        <Empty icon={<Target size={20} />} title="Nessuna sessione attiva" text="Scegli un argomento e avvia un percorso: la sessione verrà salvata automaticamente e potrai riprenderla." action={<Btn onClick={() => go('/colma')}>Colma una lacuna</Btn>} />
      </div>
    )
  }
  return <SessionInner a={a} />
}

const upd = (fn: (s: ActiveSession) => ActiveSession) => { const a = getState().active; if (a) saveActive(fn(a)) }

function SessionInner({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const [tick, setTick] = useState(0)
  const pending = useRef(0)
  useEffect(() => {
    if (a.phase >= 5) return
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      pending.current += 1000; setTick((x) => x + 1)
      if (pending.current >= 5000) { addStudy(pending.current); pending.current = 0 }
    }, 1000)
    return () => { window.clearInterval(id); if (pending.current) { addStudy(pending.current); pending.current = 0 } }
  }, [a.phase >= 5])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [a.phase])
  const elapsed = a.ms + pending.current
  void tick
  const budget = MODE_INFO[a.mode].min * 60000

  const exit = () => {
    if (a.phase >= 5) { saveActive(null); go('/'); return }
    go('/')
  }
  const visible = PHASES.map((_, i) => i).filter((i) => !(i === 2 && !t.formulas.length) && !(i === 3 && !a.exPlan.length))
  const phaseIdx = visible.indexOf(a.phase)

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 pt-safe backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-3 md:px-6">
          <button aria-label="Esci (la sessione resta salvata)" title="Esci: la sessione resta salvata" onClick={exit} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted hover:bg-ink/5"><X size={20} /></button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[14.5px] font-semibold leading-tight">{t.title}</div>
            <div className="truncate text-[11.5px] text-muted">{MODE_INFO[a.mode].label} · {PHASES[a.phase]}</div>
          </div>
          <div className={cx('flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold tabular-nums', elapsed > budget ? 'bg-warn/15 text-[rgb(var(--warn))]' : 'bg-ink/5 text-muted')}><Clock size={14} />{fmtClock(elapsed)}</div>
        </div>
        <div className="mx-auto flex max-w-6xl gap-1 px-3 pb-2 md:px-6">
          {visible.map((p, i) => (
            <div key={p} className="flex-1"><div className={cx('h-1 rounded-full transition-colors', i < phaseIdx ? 'bg-ok' : i === phaseIdx ? 'bg-primary' : 'bg-line')} />
              <div className={cx('mt-1 hidden truncate text-[10.5px] font-semibold sm:block', i === phaseIdx ? 'text-primary' : 'text-muted')}>{PHASES[p]}</div></div>
          ))}
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 pb-[calc(40px+var(--sab))] pt-5 md:px-6 md:pt-8">
        {a.phase === 0 && <Diagnosis a={a} />}
        {a.phase === 1 && <Lessons a={a} />}
        {a.phase === 2 && <Formulas a={a} />}
        {a.phase === 3 && <Exercises a={a} />}
        {a.phase === 4 && <Final a={a} />}
        {a.phase === 5 && <Summary a={a} />}
      </div>
    </div>
  )
}

function nextPhase(a: ActiveSession, from: number): number {
  const t = TOPIC[a.topicId]
  let p = from + 1
  if (p === 2 && !t.formulas.length) p = 3
  if (p === 3 && !a.exPlan.length) p = 4
  return p
}
function goPhase(p: number) {
  upd((s) => {
    let n = { ...s, phase: p }
    if (p === 4 && !n.final.length) n = { ...n, final: buildFinal(n) }
    return n
  })
}

const Wrap = ({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) => (
  <div className={cx('grid gap-6', !!aside && 'lg:grid-cols-[minmax(0,1fr)_340px]')}>
    <div className="mx-auto w-full max-w-2xl min-w-0">{children}</div>
    {aside && <aside className="hidden lg:block"><div className="sticky top-28 space-y-3">{aside}</div></aside>}
  </div>
)

function FormulaAside({ topicId }: { topicId: string }) {
  const t = TOPIC[topicId]
  if (!t.formulas.length) return null
  return (
    <Card className="p-4">
      <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">Formule dell’argomento</div>
      <div className="space-y-3">{t.formulas.map((f) => <div key={f.id}><div className="text-[12.5px] font-medium text-muted">{f.name}</div><Tex tex={f.tex} className="text-[13px]" /></div>)}</div>
    </Card>
  )
}

// ── Fase 1: diagnosi ─────────────────────────────────────
function Diagnosis({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const qs = a.diag.map((id) => t.questions.find((q) => q.id === id)!)
  const answered = qs.filter((q) => a.diagAns[q.id]).length
  const [started, setStarted] = useState(answered > 0)
  const [cur, setCur] = useState(Math.min(answered, qs.length - 1))
  if (a.diagDone) return <DiagResult a={a} />
  if (!started) return (
    <Wrap>
      <Card className="p-6">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-primary"><Target size={22} /></div>
        <h2 className="text-[22px] font-bold tracking-tight">Prima vediamo cosa sai già</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{qs.length} domande mirate (2–5 minuti) su teoria, formule e applicazione. Se non sai una risposta tocca <b>“Non lo so”</b>: una diagnosi onesta ti fa saltare ciò che conosci già e concentrare il tempo sulle vere lacune.</p>
        <Btn size="lg" className="mt-5 w-full" onClick={() => setStarted(true)}>Inizia la diagnosi</Btn>
      </Card>
    </Wrap>
  )
  const q = qs[cur]
  const ans = a.diagAns[q.id]
  return (
    <Wrap>
      <div className="mb-3 flex items-center justify-between text-[13px] font-semibold text-muted"><span>Diagnosi · domanda {cur + 1} di {qs.length}</span><Pill tone="muted">{q.skill === 'teoria' ? 'Teoria' : q.skill === 'formule' ? 'Formule' : 'Applicazione'}</Pill></div>
      <Card className="p-5">
        <QuestionView key={q.id} q={q} seed={a.seed + hash(q.id)} answered={ans} allowSkip autoFocus onAnswer={(r) => { upd((s) => ({ ...s, diagAns: { ...s.diagAns, [q.id]: r } })); if (r.ok && !r.typo) setTimeout(() => { if (cur < qs.length - 1) setCur(cur + 1); else upd((s) => finishDiagnosis(s)) }, 700) }} />
      </Card>
      {ans && (
        <Btn size="lg" className="mt-4 w-full" icon={<ArrowRight size={18} />} onClick={() => {
          if (cur < qs.length - 1) setCur(cur + 1)
          else upd((s) => finishDiagnosis(s))
        }}>{cur < qs.length - 1 ? 'Avanti' : 'Vedi la diagnosi'}</Btn>
      )}
    </Wrap>
  )
}

function DiagResult({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const { ok, tot } = diagScore(a)
  const qs = a.diag.map((id) => t.questions.find((q) => q.id === id)!)
  const wrong = qs.filter((q) => !a.diagAns[q.id]?.ok)
  const nameOf = (cid: string) => t.concepts.find((c) => c.id === cid)?.title || t.formulas.find((f) => f.id === cid)?.name || cid
  const knownC = Array.from(new Set(qs.filter((q) => a.diagAns[q.id]?.ok && q.c && !a.weak.includes(q.c)).map((q) => q.c!)))
  const missC = a.weak.filter((c) => t.concepts.some((x) => x.id === c))
  const missF = Array.from(new Set(wrong.filter((q) => q.skill === 'formule').map((q) => q.c!)))
  const appWrong = wrong.filter((q) => q.skill === 'applicazione').length
  const pct = Math.round((ok / tot) * 100)
  return (
    <Wrap>
      <Card className="p-6">
        <div className="text-[13px] font-semibold uppercase tracking-wide text-muted">La tua diagnosi</div>
        <div className="mt-1 flex items-end gap-3"><span className="text-[40px] font-bold leading-none tabular-nums">{ok}/{tot}</span><span className="pb-1 text-muted">risposte corrette</span></div>
        <Bar value={pct} tone="auto" className="mt-4" />
        <div className="mt-5 space-y-4 text-[15px]">
          {missC.length > 0 && <DiagLine icon={<Target size={16} className="text-[rgb(var(--warn))]" />} title="Concetti da recuperare" items={missC.map(nameOf)} />}
          {missF.length > 0 && <DiagLine icon={<Layers size={16} className="text-[rgb(var(--warn))]" />} title="Formule da imparare" items={missF.map(nameOf)} />}
          {appWrong > 0 && <DiagLine icon={<Flag size={16} className="text-[rgb(var(--warn))]" />} title="Difficoltà applicative" items={[`${appWrong} ${appWrong === 1 ? 'domanda applicativa sbagliata' : 'domande applicative sbagliate'}: ci lavoriamo negli esercizi guidati`]} />}
          {knownC.length > 0 && <DiagLine icon={<CheckCircle2 size={16} className="text-ok" />} title="Già padroneggiati (puoi saltarli)" items={knownC.map(nameOf)} />}
        </div>
      </Card>
      {ok === tot ? (
        <Card className="mt-4 border-ok/40 p-5">
          <div className="flex items-center gap-2 font-semibold text-ok"><Sparkles size={18} />Sembra che tu conosca già questo argomento</div>
          <p className="mt-1 text-[14.5px] text-muted">Non serve riempire il tempo: puoi dimostrare la padronanza direttamente nella verifica finale con esercizi applicativi.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Btn onClick={() => goPhase(4)}>Vai alla verifica finale</Btn>
            <Btn variant="secondary" onClick={() => goPhase(1)}>Ripassa comunque</Btn>
          </div>
        </Card>
      ) : (
        <Btn size="lg" className="mt-4 w-full" icon={<ArrowRight size={18} />} onClick={() => goPhase(1)}>Inizia il percorso personalizzato</Btn>
      )}
    </Wrap>
  )
}
function DiagLine({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return <div><div className="mb-1 flex items-center gap-2 font-semibold">{icon}{title}</div><ul className="space-y-0.5 pl-6 text-muted">{items.map((x) => <li key={x}>• <Rich text={x} /></li>)}</ul></div>
}

// ── Fase 2: micro-lezioni ────────────────────────────────
function Lessons({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const knownIds = new Set(a.diag.map((id) => t.questions.find((q) => q.id === id)!).filter((q) => a.diagAns[q.id]?.ok && q.c && !a.weak.includes(q.c)).map((q) => q.c!))
  const pool = t.concepts.filter((c) => a.mode === 'completa' || (a.mode === 'standard' ? c.level !== 'extra' : c.level === 'must') || a.weak.includes(c.id))
  const ordered = [...pool.filter((c) => a.weak.includes(c.id)), ...pool.filter((c) => !a.weak.includes(c.id) && !knownIds.has(c.id)), ...pool.filter((c) => knownIds.has(c.id) && !a.weak.includes(c.id))]
  const prereqs = a.mode === 'completa' ? (t.prereq || []).map((p) => TOPIC[p]).filter(Boolean) : []
  return (
    <Wrap aside={<FormulaAside topicId={a.topicId} />}>
      <h2 className="text-[22px] font-bold tracking-tight">{t.lesson?.length ? 'Lezione' : 'Micro-lezioni essenziali'}</h2>
      <p className="mb-5 mt-1 text-[15px] text-muted">Solo quello che serve per rispondere e risolvere. {a.weak.length ? 'In evidenza ciò che la diagnosi ha segnalato.' : ''}</p>
      {prereqs.length > 0 && (
        <Card className="mb-4 p-4">
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">Prerequisiti indispensabili</div>
          {prereqs.map((p) => (
            <div key={p.id} className="mb-3 last:mb-0">
              <div className="font-semibold">{p.title}</div>
              <ul className="mt-1 space-y-1 text-[14.5px] text-muted">{p.concepts.filter((c) => c.level === 'must').slice(0, 3).map((c) => <li key={c.id}>• <Rich text={c.rule} /></li>)}</ul>
            </div>
          ))}
        </Card>
      )}
      {t.lesson?.length ? (
        <section className="mb-5">
          <div className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted">Teoria completa</div>
          <Lesson sections={t.lesson} openAll={a.mode === 'completa'} compact />
        </section>
      ) : null}
      {t.lesson?.length ? <div className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted">Schede: regola, errore tipico</div> : null}
      <div className="space-y-3">
        {ordered.map((c) => <ConceptCard key={c.id} c={c} favKey={`${t.id}/${c.id}`} state={a.weak.includes(c.id) ? 'weak' : knownIds.has(c.id) ? 'known' : undefined} defaultOpen={!knownIds.has(c.id) || a.weak.includes(c.id)} />)}
      </div>
      <Btn size="lg" className="mt-6 w-full" icon={<ArrowRight size={18} />} onClick={() => goPhase(nextPhase(a, 1))}>
        {t.formulas.length ? 'Ho capito: passa al formulario' : a.exPlan.length ? 'Ho capito: passa agli esercizi' : 'Ho capito: passa alla verifica'}
      </Btn>
    </Wrap>
  )
}

// ── Fase 3: formulario ───────────────────────────────────
function Formulas({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const [recall, setRecall] = useState(false)
  const list = a.mode === 'rapida' ? t.formulas.filter((f, i) => i < 2 || a.weak.includes(f.id)) : t.formulas
  return (
    <Wrap>
      <h2 className="text-[22px] font-bold tracking-tight">Formulario intelligente</h2>
      <p className="mt-1 text-[15px] text-muted">Per ogni formula: significato, unità, quando usarla e l’errore tipico. Salva con ★ quelle da ripassare.</p>
      <div className="mb-5 mt-4 flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
        <div className="flex items-center gap-2 text-[14.5px] font-medium">{recall ? <EyeOff size={17} /> : <Eye size={17} />}Richiamo attivo: nascondi le formule</div>
        <Toggle on={recall} onChange={setRecall} label="Richiamo attivo" />
      </div>
      <div className="space-y-3">{list.map((f) => <FormulaCard key={f.id + String(recall)} f={f} favKey={`${t.id}/${f.id}`} recall={recall} flagged={a.weak.includes(f.id)} compact={a.mode === 'rapida'} />)}</div>
      <Btn size="lg" className="mt-6 w-full" icon={<ArrowRight size={18} />} onClick={() => goPhase(nextPhase(a, 2))}>{a.exPlan.length ? 'Ora impara a risolvere' : 'Vai alla verifica'}</Btn>
    </Wrap>
  )
}

// ── Fase 4: impara a risolvere ───────────────────────────
function Exercises({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const idx = Math.min(a.exIdx, a.exPlan.length - 1)
  const plan = a.exPlan[idx]
  const ex = t.exercises[plan.ex]
  const inst = useMemo(() => genEx(t, plan.ex, plan.seed), [t, plan.ex, plan.seed])
  const done = a.exResults[idx]
  const last = idx === a.exPlan.length - 1
  return (
    <Wrap aside={<FormulaAside topicId={a.topicId} />}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[22px] font-bold tracking-tight">Impara a risolvere</h2>
        <span className="text-[13px] font-semibold text-muted">{idx + 1} / {a.exPlan.length}</span>
      </div>
      {plan.easier && <div className="mb-3 rounded-xl bg-tint px-4 py-2.5 text-[14px] text-primary">Esercizio analogo più semplice: stesso ragionamento, numeri nuovi.</div>}
      <GuidedExercise key={`${idx}-${plan.seed}`} inst={inst} seed={plan.seed} title={ex.title} level={plan.easier ? 'base' : ex.level}
        onDone={(o) => upd((s) => { const r = [...s.exResults]; r[idx] = { level: ex.level, ok: o.ok, attempts: o.attempts, err: o.err }; return { ...s, exResults: r } })}
        onEasier={() => upd((s) => {
          const base = t.exercises.findIndex((e) => e.level === 'base')
          const plan2 = [...s.exPlan]
          plan2.splice(idx + 1, 0, { ex: base >= 0 ? base : plan.ex, seed: plan.seed + 7919, easier: true })
          return { ...s, exPlan: plan2, exIdx: idx + 1 }
        })} />
      {done && (
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {!last && <Btn size="lg" className="sm:col-span-2" icon={<ArrowRight size={18} />} onClick={() => upd((s) => ({ ...s, exIdx: idx + 1 }))}>Prossimo esercizio</Btn>}
          {last && <Btn size="lg" className="sm:col-span-2" icon={<ArrowRight size={18} />} onClick={() => goPhase(4)}>Vai alla verifica finale</Btn>}
          {!last && <Btn variant="ghost" onClick={() => goPhase(4)}>Salta alla verifica</Btn>}
        </div>
      )}
    </Wrap>
  )
}

// ── Fase 5: verifica ─────────────────────────────────────
function Final({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const items = a.final
  const answered = Object.keys(a.finalAns).length
  const [cur, setCur] = useState(Math.min(answered, Math.max(0, items.length - 1)))
  const [started, setStarted] = useState(answered > 0)
  if (!items.length) return <Wrap><Empty icon={<Target size={20} />} title="Verifica non disponibile" text="Non ci sono domande sufficienti." action={<Btn onClick={() => upd((s) => commitSession(s))}>Concludi</Btn>} /></Wrap>
  if (!started) return (
    <Wrap>
      <Card className="p-6">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-primary"><Check size={22} /></div>
        <h2 className="text-[22px] font-bold tracking-tight">Verifica finale</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{items.length} prove su teoria, formule, applicazione e risoluzione autonoma. Niente aiuti: un solo tentativo. L’argomento risulta <b>acquisito</b> solo se dimostri di saper applicare, non solo di ricordare.</p>
        <Btn size="lg" className="mt-5 w-full" onClick={() => setStarted(true)}>Inizia la verifica</Btn>
      </Card>
    </Wrap>
  )
  const it = items[cur]
  const ans = a.finalAns[cur]
  const setAns = (r: { ok: boolean; v: string; err?: string }) => upd((s) => ({ ...s, finalAns: { ...s.finalAns, [cur]: r } }))
  return (
    <Wrap>
      <div className="mb-3 flex items-center justify-between text-[13px] font-semibold text-muted"><span>Verifica · {cur + 1} di {items.length}</span>
        <div className="flex gap-1">{items.map((_, i) => <span key={i} className={cx('h-1.5 w-4 rounded-full', a.finalAns[i] ? (a.finalAns[i].ok ? 'bg-ok' : 'bg-bad') : i === cur ? 'bg-primary' : 'bg-line')} />)}</div>
      </div>
      <Card className="p-5">
        {it.t === 'q'
          ? <QuestionView key={`f${cur}`} q={t.questions.find((q) => q.id === it.id)!} seed={a.seed + 31 + cur} answered={ans} onAnswer={setAns} />
          : <SoloExercise key={`f${cur}`} inst={genEx(t, it.ex, it.seed)} seed={it.seed} answered={ans} onAnswer={setAns} />}
      </Card>
      {ans && (
        <Btn size="lg" className="mt-4 w-full" icon={<ArrowRight size={18} />} onClick={() => {
          if (cur < items.length - 1) setCur(cur + 1)
          else upd((s) => commitSession(s))
        }}>{cur < items.length - 1 ? 'Avanti' : 'Vedi il risultato'}</Btn>
      )}
    </Wrap>
  )
}

// ── Riepilogo ────────────────────────────────────────────
function Summary({ a }: { a: ActiveSession }) {
  const t = TOPIC[a.topicId]
  const st = useStore((s) => s)
  const r = scoreFinal(a)
  const nameOf = (cid?: string) => (cid ? t.concepts.find((c) => c.id === cid)?.title || t.formulas.find((f) => f.id === cid)?.name : undefined)
  const finalQs = a.final.map((it, i) => ({ it, ok: !!a.finalAns[i]?.ok, q: it.t === 'q' ? t.questions.find((q) => q.id === it.id) : undefined }))
  const acquired = Array.from(new Set(finalQs.filter((x) => x.ok && x.q?.c).map((x) => nameOf(x.q!.c)).filter(Boolean))) as string[]
  const toFix = Array.from(new Set(finalQs.filter((x) => !x.ok && x.q?.c).map((x) => nameOf(x.q!.c)).filter(Boolean))) as string[]
  const exWrong = finalQs.some((x) => !x.ok && x.it.t === 'x') || a.exResults.some((e) => !e.ok)
  const rec = recommended(st)
  const tone = r.level === 'acq' ? 'ok' : r.level === 'via' ? 'warn' : 'bad'
  const close = (path: string) => { saveActive(null); go(path) }
  const nextMsg = r.level === 'acq'
    ? 'Ottimo: ripassa tra qualche giorno con una sessione rapida per fissarlo a lungo termine.'
    : r.level === 'via' ? 'Conosci i concetti ma commetti errori: rifai una sessione rapida concentrandoti sugli esercizi.'
      : 'Serve un breve recupero: ripeti in modalità completa, partendo dalle micro-lezioni segnalate.'
  return (
    <Wrap>
      <Card className="overflow-hidden">
        <div className={cx('p-6', tone === 'ok' ? 'bg-ok/10' : tone === 'warn' ? 'bg-warn/10' : 'bg-bad/[.07]')}>
          <div className="text-[13px] font-semibold uppercase tracking-wide text-muted">Riepilogo finale</div>
          <div className={cx('mt-1 text-[28px] font-bold tracking-tight', tone === 'ok' ? 'text-ok' : tone === 'warn' ? 'text-[rgb(var(--warn))]' : 'text-bad')}>{LEVEL_LABEL[r.level]}</div>
          <div className="mt-1 text-[15px] text-muted">{t.title} · {r.score}% nella verifica · {fmtMin(a.ms)}</div>
        </div>
        <div className="space-y-3 p-6">
          {(Object.keys(SKILL_LABEL) as SkillKey[]).map((k) => r.detail[k].tot > 0 && (
            <div key={k}><div className="mb-1 flex justify-between text-[14px]"><span>{SKILL_LABEL[k]}</span><span className="tabular-nums text-muted">{r.detail[k].ok}/{r.detail[k].tot}</span></div><Bar value={(r.detail[k].ok / r.detail[k].tot) * 100} tone="auto" /></div>
          ))}
        </div>
      </Card>
      <div className="mt-4 grid gap-3">
        {acquired.length > 0 && <Card className="p-4"><div className="mb-1 flex items-center gap-2 font-semibold text-ok"><CheckCircle2 size={17} />Cosa hai acquisito</div><ul className="pl-6 text-[14.5px] text-muted">{acquired.map((x) => <li key={x}>• {x}</li>)}</ul></Card>}
        {(toFix.length > 0 || exWrong) && <Card className="p-4"><div className="mb-1 flex items-center gap-2 font-semibold text-[rgb(var(--warn))]"><Target size={17} />Cosa resta da consolidare</div><ul className="pl-6 text-[14.5px] text-muted">{toFix.map((x) => <li key={x}>• {x}</li>)}{exWrong && <li>• Risoluzione autonoma degli esercizi</li>}</ul></Card>}
        <Card className="p-4"><div className="mb-1 flex items-center gap-2 font-semibold"><ArrowRight size={17} />Cosa fare adesso</div><p className="text-[14.5px] text-muted">{nextMsg}</p></Card>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {r.level !== 'acq'
          ? <Btn size="lg" className="sm:col-span-2" icon={<RotateCcw size={18} />} onClick={() => { saveActive(buildSession(t.id, r.level === 'via' ? 'rapida' : 'completa')) }}>Recupero mirato ({r.level === 'via' ? 'rapida' : 'completa'})</Btn>
          : rec && rec.topicId !== t.id && <Btn size="lg" className="sm:col-span-2" icon={<ArrowRight size={18} />} onClick={() => close(`/t/${rec.topicId}`)}>Prossimo: {TOPIC[rec.topicId].title}</Btn>}
        <Btn variant="secondary" icon={<HomeIcon size={17} />} onClick={() => close('/')}>Torna alla home</Btn>
        <Btn variant="secondary" onClick={() => close(`/t/${t.id}`)}>Scheda argomento</Btn>
      </div>
      <p className="mt-4 text-center text-[12.5px] text-muted">{SUBJECTS[t.subject].name} · Unità {t.unitN} · progressi salvati su questo dispositivo</p>
    </Wrap>
  )
}
