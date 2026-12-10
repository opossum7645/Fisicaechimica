import { useMemo, useState } from 'react'
import { AlertTriangle, Bookmark, BookmarkCheck, Check, ChevronDown, Eye, HelpCircle, Lightbulb, Star, Target, X as XIcon } from 'lucide-react'
import type { Concept, ExInstance, Formula, Question } from '../data/types'
import { Rich, Tex } from '../lib/math'
import { shuffle } from '../lib/rng'
import { close, diagnose, parseNum } from '../lib/engine'
import { recordAnswer, toggleFav, useStore } from '../lib/store'
import { NumOpt, checkFill, numOptions } from '../lib/answers'
import { Btn, Pill, cx } from './ui'
import { fmt } from '../data/dsl'

const LEVEL_TXT = { must: ['Indispensabile', 'primary'], useful: ['Utile', 'muted'], extra: ['Approfondimento', 'muted'] } as const

export function ConceptCard({ c, favKey, state, defaultOpen = true }: { c: Concept; favKey: string; state?: 'weak' | 'known'; defaultOpen?: boolean }) {
  const fav = useStore((s) => s.favC.includes(favKey))
  const [open, setOpen] = useState(defaultOpen)
  const [deep, setDeep] = useState(false)
  return (
    <div className={cx('rounded-2xl border bg-surface shadow-card', state === 'weak' ? 'border-primary/40' : 'border-line')}>
      <div className="flex items-start gap-3 p-4">
        <button onClick={() => setOpen(!open)} className="flex-1 text-left">
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            <Pill tone={LEVEL_TXT[c.level][1] as any}>{LEVEL_TXT[c.level][0]}</Pill>
            {state === 'weak' && <Pill tone="warn"><Target size={11} />Da recuperare</Pill>}
            {state === 'known' && <Pill tone="ok"><Check size={11} />Già padroneggiato</Pill>}
          </div>
          <div className="text-[17px] font-semibold leading-snug">{c.title}</div>
        </button>
        <button aria-label={fav ? 'Rimuovi dai salvati' : 'Salva concetto'} onClick={() => toggleFav('favC', favKey)} className={cx('mt-1 rounded-lg p-2 transition hover:bg-ink/5', fav ? 'text-primary' : 'text-muted')}>
          {fav ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
        </button>
        <button aria-label="Espandi" onClick={() => setOpen(!open)} className="mt-1 rounded-lg p-2 text-muted hover:bg-ink/5"><ChevronDown size={19} className={cx('transition', open && 'rotate-180')} /></button>
      </div>
      {open && (
        <div className="anim-in space-y-3 px-4 pb-4 text-[15px] leading-relaxed">
          <Block label="Cosa devi sapere"><Rich text={c.know} /></Block>
          <Block label="Perché è importante"><span className="text-muted"><Rich text={c.why} /></span></Block>
          <div className="rounded-xl bg-tint px-4 py-3">
            <div className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-primary"><Lightbulb size={14} />Regola da ricordare</div>
            <div className="font-medium"><Rich text={c.rule} /></div>
          </div>
          <div className="rounded-xl border border-warn/40 bg-warn/[.07] px-4 py-3">
            <div className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-[rgb(var(--warn))]"><AlertTriangle size={14} />Errore da evitare</div>
            <Rich text={c.error} />
          </div>
          <button onClick={() => setDeep(!deep)} className="flex items-center gap-1.5 text-sm font-semibold text-primary"><ChevronDown size={16} className={cx('transition', deep && 'rotate-180')} />Approfondisci</button>
          {deep && <div className="anim-in rounded-xl border border-line px-4 py-3 text-muted"><Rich text={c.deep} /></div>}
        </div>
      )}
    </div>
  )
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><div className="mb-0.5 text-[12px] font-semibold uppercase tracking-wide text-muted">{label}</div><div>{children}</div></div>
}

export function FormulaCard({ f, favKey, flagged, compact, recall }: { f: Formula; favKey: string; flagged?: boolean; compact?: boolean; recall?: boolean }) {
  const fav = useStore((s) => s.favF.includes(favKey))
  const [open, setOpen] = useState(!compact)
  const [hidden, setHidden] = useState(!!recall)
  return (
    <div className={cx('rounded-2xl border bg-surface shadow-card', flagged ? 'border-primary/40' : 'border-line')}>
      <div className="flex items-start gap-2 p-4 pb-2">
        <div className="flex-1">
          {flagged && <Pill tone="warn" className="mb-1"><Target size={11} />Da memorizzare</Pill>}
          <div className="text-[16px] font-semibold leading-snug">{f.name}</div>
        </div>
        <button aria-label={fav ? 'Rimuovi dai preferiti' : 'Salva formula'} onClick={() => toggleFav('favF', favKey)} className={cx('rounded-lg p-2 transition hover:bg-ink/5', fav ? 'text-warn' : 'text-muted')}>
          <Star size={19} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="px-4">
        {hidden ? (
          <button onClick={() => setHidden(false)} className="flex w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-primary/40 bg-tint/50 py-5 text-sm font-semibold text-primary">
            <Eye size={18} />Prova a scriverla a mente, poi tocca per verificare
          </button>
        ) : (
          <div className="rounded-xl bg-bg px-3 py-2"><Tex tex={f.tex} /></div>
        )}
      </div>
      {!hidden && (
        <div className="px-4 pb-3 pt-3">
          <div className="grid gap-1.5">
            {f.vars.map((v, i) => (
              <div key={i} className="flex items-baseline gap-2 text-[14px]">
                <span className="min-w-[2.2rem] shrink-0 font-medium"><Rich text={`$${v.s}$`} /></span>
                <span className="flex-1 text-muted">{v.m}</span>
                {v.u && v.u !== '—' && <span className="shrink-0 rounded-md bg-ink/5 px-1.5 py-0.5 text-[12px] font-medium text-muted">{v.u}</span>}
              </div>
            ))}
          </div>
          <button onClick={() => setOpen(!open)} className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-primary"><ChevronDown size={16} className={cx('transition', open && 'rotate-180')} />{open ? 'Nascondi dettagli' : 'Quando e come usarla'}</button>
          {open && (
            <div className="anim-in mt-3 grid gap-3 text-[14.5px] leading-relaxed md:grid-cols-2">
              <FBox t="Quando usarla" x={f.when} />
              <FBox t="Come riconoscere l’esercizio" x={f.recognize} />
              <FBox t="Isolare la variabile" x={f.isolate} />
              <FBox t="Esempio" x={f.example} />
              <div className="rounded-xl border border-warn/40 bg-warn/[.07] p-3 md:col-span-2"><div className="mb-0.5 text-[11px] font-semibold uppercase tracking-wide text-[rgb(var(--warn))]">Errori tipici e validità</div><Rich text={f.pitfalls} /></div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
function FBox({ t, x }: { t: string; x: string }) {
  if (!x || x === '—') return null
  return <div className="rounded-xl border border-line p-3"><div className="mb-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted">{t}</div><Rich text={x} /></div>
}

// ── domande ──────────────────────────────────────────────
export interface Answered { ok: boolean; v: string; typo?: boolean }

/** 5 opzioni numeriche stile esame */
export function NumChoices({ opts, unit, picked, done, onPick }: { opts: NumOpt[]; unit: string; picked: number[]; done: boolean; onPick: (o: NumOpt, i: number) => void }) {
  return (
    <div className="grid gap-2">
      {opts.map((o, i) => {
        const was = picked.includes(i)
        return (
          <button key={i} disabled={done || was} onClick={() => onPick(o, i)}
            className={cx('flex min-h-[50px] items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-[16px] tabular-nums transition',
              was && o.ok && 'border-ok bg-ok/10', was && !o.ok && 'border-bad bg-bad/[.08]', done && !was && o.ok && 'border-ok',
              !was && !(done && o.ok) && 'border-line bg-surface hover:border-primary/50 active:scale-[.99]', done && !was && !o.ok && 'opacity-55')}>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-ink/5 text-[12px] font-bold text-muted">{'ABCDE'[i]}</span>
            <span className="flex-1 font-medium">{o.label}{unit ? ` ${unit}` : ''}</span>
            {was && (o.ok ? <Check size={17} className="text-ok" /> : <XIcon size={17} className="text-bad" />)}
          </button>
        )
      })}
    </div>
  )
}

export function FillInput({ done, answered, onSubmit, autoFocus }: { done: boolean; answered?: Answered; onSubmit: (v: string) => void; autoFocus?: boolean }) {
  const [val, setVal] = useState('')
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!done && val.trim()) onSubmit(val) }} className="flex flex-wrap items-center gap-2">
      <input autoFocus={autoFocus} autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" disabled={done} value={done ? answered!.v : val} onChange={(e) => setVal(e.target.value)} placeholder="Una parola"
        className={cx('h-12 min-w-0 flex-1 rounded-xl border bg-surface px-4 text-[16px] font-medium uppercase tracking-wide outline-none transition placeholder:normal-case placeholder:tracking-normal focus:border-primary', done ? (answered!.ok ? 'border-ok' : 'border-bad') : 'border-line')} />
      {!done && <Btn type="submit" disabled={!val.trim()}>Conferma</Btn>}
    </form>
  )
}

export function QuestionView({ q, seed, answered, onAnswer, allowSkip, hideExp, record = true, autoFocus }: { q: Question; seed: number; answered?: Answered; onAnswer: (a: Answered) => void; allowSkip?: boolean; hideExp?: boolean; record?: boolean; autoFocus?: boolean }) {
  const mode = useStore((s) => s.answerMode)
  const opts = useMemo(() => (q.opts ? shuffle(q.opts.map((o, i) => ({ o, i })), seed) : []), [q, seed])
  const nOpts = useMemo(() => (q.num ? numOptions(q.num.v, [], q.num.tol, seed) : []), [q, seed])
  const [val, setVal] = useState('')
  const [err, setErr] = useState('')
  const done = !!answered
  const answer = (a: Answered) => { if (record && a.v !== 'skip') recordAnswer(q.id, a.ok); if (record && a.v === 'skip') recordAnswer(q.id, false); onAnswer(a) }
  const submitNum = () => {
    const v = parseNum(val)
    if (v === null) { setErr('Inserisci un numero valido (es. 2,5 oppure 3e-4).'); return }
    setErr('')
    answer({ ok: close(v, q.num!.v, q.num!.tol), v: val })
  }
  const parts = q.fill ? q.q.split('____') : null
  return (
    <div>
      {q.fill && <Pill tone="primary" className="mb-2">Completamento · una parola</Pill>}
      <div className="mb-4 text-[17px] font-medium leading-relaxed">
        {parts ? <>{parts.map((p, i) => <span key={i}><Rich text={p} />{i < parts.length - 1 && <span className={cx('mx-1 inline-block min-w-[70px] border-b-2 px-1 text-center font-semibold uppercase', done ? (answered!.ok ? 'border-ok text-ok' : 'border-bad text-bad') : 'border-primary/50 text-primary')}>{done ? (answered!.ok ? answered!.v : q.fill![0]) : '\u00a0'}</span>}</span>)}</> : <Rich text={q.q} />}
      </div>
      {q.opts ? (
        <div className="grid gap-2">
          {opts.map(({ o, i }, k) => {
            const chosen = answered?.v === String(i)
            const correct = i === 0
            return (
              <button key={i} disabled={done} onClick={() => answer({ ok: i === 0, v: String(i) })}
                className={cx('flex min-h-[50px] items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-[15px] transition',
                  !done && 'border-line bg-surface hover:border-primary/50 active:scale-[.99]',
                  done && correct && 'border-ok bg-ok/10',
                  done && chosen && !correct && 'border-bad bg-bad/10',
                  done && !chosen && !correct && 'border-line opacity-60')}>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-ink/5 text-[12px] font-bold text-muted">{'ABCDE'[k]}</span>
                <span className="flex-1"><Rich text={o} /></span>
                {done && correct && <Check size={18} className="text-ok" />}
                {done && chosen && !correct && <XIcon size={18} className="text-bad" />}
              </button>
            )
          })}
        </div>
      ) : q.fill ? (
        <FillInput done={done} answered={answered} autoFocus={autoFocus} onSubmit={(v) => { const r = checkFill(v, q.fill!); answer({ ok: r !== 'no', v, typo: r === 'typo' }) }} />
      ) : mode === 'opzioni' ? (
        <NumChoices opts={nOpts} unit={q.num!.u} done={done} picked={done && answered!.v.startsWith('#') ? [Number(answered!.v.slice(1))] : []} onPick={(o, i) => answer({ ok: o.ok, v: '#' + i })} />
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (!done) submitNum() }} className="flex flex-wrap items-center gap-2">
          <input inputMode="decimal" autoComplete="off" disabled={done} value={done ? answered!.v : val} onChange={(e) => setVal(e.target.value)} placeholder="Il tuo risultato"
            className={cx('h-12 min-w-0 flex-1 rounded-xl border bg-surface px-4 text-[16px] outline-none transition focus:border-primary', done ? (answered!.ok ? 'border-ok' : 'border-bad') : 'border-line')} />
          {q.num!.u && <span className="rounded-lg bg-ink/5 px-3 py-2.5 text-sm font-medium text-muted">{q.num!.u}</span>}
          {!done && <Btn type="submit" disabled={!val.trim()}>Verifica</Btn>}
          {err && <div className="w-full text-sm text-bad">{err}</div>}
        </form>
      )}
      {!done && allowSkip && (
        <button onClick={() => answer({ ok: false, v: 'skip' })} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><HelpCircle size={15} />Non lo so</button>
      )}
      {done && !hideExp && (
        <div className={cx('anim-in mt-4 rounded-xl px-4 py-3 text-[15px]', answered!.ok ? 'bg-ok/10' : 'bg-bad/[.08]')}>
          <div className={cx('mb-1 font-semibold', answered!.ok ? 'text-ok' : 'text-bad')}>{answered!.ok ? (answered!.typo ? `Accettata, ma si scrive “${q.fill![0].toUpperCase()}”` : 'Corretto') : answered!.v === 'skip' ? 'Da imparare' : 'Non corretto'}</div>
          {!answered!.ok && q.num && <div className="mb-1">Risultato atteso: <b>{fmt(q.num.v)} {q.num.u}</b></div>}
          {!answered!.ok && q.fill && <div className="mb-1">Risposta: <b className="uppercase">{q.fill[0]}</b></div>}
          <Rich text={q.exp} />
        </div>
      )}
    </div>
  )
}

// ── esercizio guidato ────────────────────────────────────
export interface ExOutcome { ok: boolean; attempts: number; err?: string }

export function GuidedExercise({ inst, seed, onDone, onEasier, title, level }: { inst: ExInstance; seed: number; onDone: (o: ExOutcome) => void; onEasier?: () => void; title: string; level: string }) {
  const [step, setStep] = useState(0) // 0 richiesta · 1 formula · 2 risultato · 3 fatto
  const [pick, setPick] = useState<Record<number, number[]>>({})
  const [val, setVal] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [diag, setDiag] = useState<{ key: string; msg: string } | null>(null)
  const [formulaErr, setFormulaErr] = useState(false)
  const [result, setResult] = useState<ExOutcome | null>(null)
  const [inputErr, setInputErr] = useState('')
  const askOpts = useMemo(() => shuffle(inst.ask.map((o, i) => ({ o, i })), seed + 1), [inst, seed])
  const fOpts = useMemo(() => shuffle(inst.formula.map((o, i) => ({ o, i })), seed + 2), [inst, seed])
  const mcqOpts = useMemo(() => (inst.ans.kind === 'mcq' ? shuffle(inst.ans.opts.map((o, i) => ({ o, i })), seed + 3) : []), [inst, seed])
  const mode = useStore((s) => s.answerMode)
  const nOpts = useMemo(() => (inst.ans.kind === 'num' ? numOptions(inst.ans.v, inst.errs, inst.ans.tol ?? 0.03, seed + 4) : []), [inst, seed])
  const pickNum = (o: NumOpt, i: number) => {
    if (inst.ans.kind !== 'num') return
    const att = attempts + 1
    setPick((p) => ({ ...p, 2: [...(p[2] || []), i] }))
    setAttempts(att)
    if (o.ok) return finish(true, att)
    const d = diagnose(o.v, inst.ans.v, inst.errs)
    setDiag(d)
    if (att >= 2) finish(false, att, d.key)
  }

  const choose = (st: number, i: number) => {
    const prev = pick[st] || []
    if (prev.includes(0)) return
    setPick({ ...pick, [st]: [...prev, i] })
    if (i === 0) setTimeout(() => setStep(st + 1), 450)
    else if (st === 1) setFormulaErr(true)
  }
  const finish = (ok: boolean, att: number, err?: string) => { const o = { ok, attempts: att, err: err || (formulaErr ? 'formula' : undefined) }; setResult(o); setStep(3); onDone(o) }

  const submit = (mcqI?: number) => {
    const att = attempts + 1
    if (inst.ans.kind === 'mcq') {
      const ok = mcqI === 0
      setPick({ ...pick, 2: [...(pick[2] || []), mcqI!] })
      if (ok) return finish(true, att)
      setAttempts(att)
      setDiag({ key: 'teoria', msg: 'Risposta non corretta. ' + inst.hint })
      if (att >= 2) finish(false, att, 'teoria')
      return
    }
    const v = parseNum(val)
    if (v === null) { setInputErr('Inserisci un numero valido (es. 12,5 oppure 3,2e-4).'); return }
    setInputErr('')
    setAttempts(att)
    if (close(v, inst.ans.v, inst.ans.tol ?? 0.03)) return finish(true, att)
    const d = diagnose(v, inst.ans.v, inst.errs)
    setDiag(d)
    if (att >= 2) finish(false, att, d.key)
  }

  const stepper = ['Richiesta', 'Formula', 'Risultato']
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Pill tone="primary">{level === 'base' ? 'Base guidato' : level === 'intermedio' ? 'Intermedio' : 'Tipo esame'}</Pill>
        <span className="text-sm font-medium text-muted">{title}</span>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-4 text-[16.5px] leading-relaxed shadow-card"><Rich text={inst.text} /></div>
      <div className="flex gap-1.5">
        {stepper.map((s, i) => <div key={s} className="flex-1"><div className={cx('h-1 rounded-full', i < step ? 'bg-ok' : i === step ? 'bg-primary' : 'bg-line')} /><div className={cx('mt-1 text-[11px] font-semibold', i === step ? 'text-primary' : 'text-muted')}>{s}</div></div>)}
      </div>

      {[0, 1].map((st) => step >= st && (
        <div key={st} className="anim-in">
          <div className="mb-2 text-sm font-semibold">{st === 0 ? '1 · Che cosa ti chiede il problema?' : '2 · Quale formula o principio usi?'}</div>
          <div className="grid gap-2">
            {(st === 0 ? askOpts : fOpts).map(({ o, i }) => {
              const picked = (pick[st] || []).includes(i)
              const solved = (pick[st] || []).includes(0)
              return (
                <button key={i} disabled={solved || picked} onClick={() => choose(st, i)} className={cx('flex min-h-[48px] items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-[15px] transition',
                  picked && i === 0 && 'border-ok bg-ok/10', picked && i !== 0 && 'border-bad bg-bad/[.08] line-through decoration-bad/50', !picked && !solved && 'border-line bg-surface hover:border-primary/50', !picked && solved && 'border-line opacity-50')}>
                  <span className="flex-1"><Rich text={o} /></span>{picked && (i === 0 ? <Check size={17} className="text-ok" /> : <XIcon size={17} className="text-bad" />)}
                </button>
              )
            })}
          </div>
          {st === 1 && formulaErr && !(pick[1] || []).includes(0) && <div className="mt-2 text-sm text-bad">Non è quella giusta: rileggi cosa è noto e cosa si chiede, poi riprova.</div>}
        </div>
      ))}

      {step >= 2 && (
        <div className="anim-in">
          <div className="mb-2 text-sm font-semibold">{inst.ans.kind === 'num' && mode === 'opzioni' ? '3 · Stima o calcola, poi scegli il risultato' : '3 · Calcola e inserisci il risultato'}</div>
          {inst.ans.kind === 'num' && mode === 'opzioni' ? (
            <NumChoices opts={nOpts} unit={inst.ans.u} picked={pick[2] || []} done={step === 3} onPick={pickNum} />
          ) : inst.ans.kind === 'num' ? (
            <form onSubmit={(e) => { e.preventDefault(); if (step === 2) submit() }} className="flex flex-wrap items-center gap-2">
              <input inputMode="decimal" autoComplete="off" disabled={step === 3} value={val} onChange={(e) => setVal(e.target.value)} placeholder="Es. 12,5 oppure 3,2e-4"
                className={cx('h-12 min-w-0 flex-1 rounded-xl border bg-surface px-4 text-[16px] outline-none focus:border-primary', result ? (result.ok ? 'border-ok' : 'border-bad') : 'border-line')} />
              {inst.ans.u && <span className="rounded-lg bg-ink/5 px-3 py-2.5 text-sm font-medium text-muted">{inst.ans.u}</span>}
              {step === 2 && <Btn type="submit" disabled={!val.trim()}>{attempts ? 'Riprova' : 'Verifica'}</Btn>}
              {inputErr && <div className="w-full text-sm text-bad">{inputErr}</div>}
            </form>
          ) : (
            <div className="grid gap-2">
              {mcqOpts.map(({ o, i }) => {
                const picked = (pick[2] || []).includes(i)
                return (
                  <button key={i} disabled={step === 3 || picked} onClick={() => submit(i)} className={cx('flex min-h-[48px] items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-[15px] transition',
                    picked && i === 0 && 'border-ok bg-ok/10', picked && i !== 0 && 'border-bad bg-bad/[.08]', step === 3 && !picked && i === 0 && 'border-ok', !picked && 'border-line bg-surface hover:border-primary/50')}>
                    <span className="flex-1"><Rich text={o} /></span>
                  </button>
                )
              })}
            </div>
          )}
          {diag && step === 2 && (
            <div className="anim-in mt-3 rounded-xl border border-warn/40 bg-warn/[.07] p-4 text-[15px]">
              <div className="mb-1 font-semibold text-[rgb(var(--warn))]">Ci sei quasi: ragionaci ancora</div>
              <Rich text={diag.msg} />
              <div className="mt-2 text-muted"><b>Suggerimento:</b> <Rich text={inst.hint} /></div>
            </div>
          )}
        </div>
      )}

      {step === 3 && result && (
        <div className="anim-in space-y-3">
          <div className={cx('rounded-xl p-4', result.ok ? 'bg-ok/10' : 'bg-bad/[.08]')}>
            <div className={cx('font-semibold', result.ok ? 'text-ok' : 'text-bad')}>{result.ok ? (result.attempts === 1 ? 'Perfetto, al primo tentativo.' : 'Corretto dopo un secondo tentativo.') : 'Non ancora: guarda dove si è inceppato il ragionamento.'}</div>
            {!result.ok && diag && <div className="mt-1 text-[15px]"><b>Natura dell’errore:</b> <Rich text={diag.msg} /></div>}
            {inst.ans.kind === 'num' && <div className="mt-1 text-[15px]">Risultato: <b>{fmt(inst.ans.v)} {inst.ans.u}</b></div>}
          </div>
          <div className="rounded-xl border border-line bg-surface p-4">
            <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">Soluzione passo per passo</div>
            <ol className="space-y-2 text-[15px] leading-relaxed">
              {inst.steps.map((s, i) => <li key={i} className="flex gap-3"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tint text-[11px] font-bold text-primary">{i + 1}</span><span className="flex-1"><Rich text={s} /></span></li>)}
            </ol>
          </div>
          {!result.ok && onEasier && <Btn variant="soft" onClick={onEasier} className="w-full">Prova un esercizio analogo più semplice</Btn>}
        </div>
      )}
    </div>
  )
}

/** Esercizio in verifica: nessuna guida, un solo tentativo */
export function SoloExercise({ inst, seed, answered, onAnswer }: { inst: ExInstance; seed: number; answered?: { ok: boolean; v: string; err?: string }; onAnswer: (a: { ok: boolean; v: string; err?: string }) => void }) {
  const [val, setVal] = useState('')
  const [inErr, setInErr] = useState('')
  const mcq = useMemo(() => (inst.ans.kind === 'mcq' ? shuffle(inst.ans.opts.map((o, i) => ({ o, i })), seed + 3) : []), [inst, seed])
  const mode = useStore((s) => s.answerMode)
  const nOpts = useMemo(() => (inst.ans.kind === 'num' ? numOptions(inst.ans.v, inst.errs, inst.ans.tol ?? 0.03, seed + 4) : []), [inst, seed])
  const done = !!answered
  return (
    <div>
      <Pill tone="primary" className="mb-2">Risoluzione autonoma</Pill>
      <div className="mb-4 text-[17px] font-medium leading-relaxed"><Rich text={inst.text} /></div>
      {inst.ans.kind === 'num' && mode === 'opzioni' ? (
        <NumChoices opts={nOpts} unit={inst.ans.u} done={done} picked={done && answered!.v.startsWith('#') ? [Number(answered!.v.slice(1))] : []}
          onPick={(o, i) => onAnswer({ ok: o.ok, v: '#' + i, err: o.ok ? undefined : diagnose(o.v, (inst.ans as any).v, inst.errs).key })} />
      ) : inst.ans.kind === 'num' ? (
        <form onSubmit={(e) => {
          e.preventDefault(); if (done) return
          const v = parseNum(val); if (v === null) { setInErr('Inserisci un numero valido.'); return }
          const ok = close(v, (inst.ans as any).v, (inst.ans as any).tol ?? 0.03)
          onAnswer({ ok, v: val, err: ok ? undefined : diagnose(v, (inst.ans as any).v, inst.errs).key })
        }} className="flex flex-wrap items-center gap-2">
          <input inputMode="decimal" autoComplete="off" disabled={done} value={done ? answered!.v : val} onChange={(e) => setVal(e.target.value)} placeholder="Il tuo risultato"
            className={cx('h-12 min-w-0 flex-1 rounded-xl border bg-surface px-4 text-[16px] outline-none focus:border-primary', done ? (answered!.ok ? 'border-ok' : 'border-bad') : 'border-line')} />
          {inst.ans.u && <span className="rounded-lg bg-ink/5 px-3 py-2.5 text-sm font-medium text-muted">{inst.ans.u}</span>}
          {!done && <Btn type="submit" disabled={!val.trim()}>Verifica</Btn>}
          {inErr && <div className="w-full text-sm text-bad">{inErr}</div>}
        </form>
      ) : (
        <div className="grid gap-2">
          {mcq.map(({ o, i }) => (
            <button key={i} disabled={done} onClick={() => onAnswer({ ok: i === 0, v: String(i), err: i === 0 ? undefined : 'teoria' })} className={cx('min-h-[48px] rounded-xl border px-4 py-2.5 text-left text-[15px]',
              done && i === 0 && 'border-ok bg-ok/10', done && answered!.v === String(i) && i !== 0 && 'border-bad bg-bad/[.08]', !done && 'border-line bg-surface hover:border-primary/50', done && i !== 0 && answered!.v !== String(i) && 'border-line opacity-60')}><Rich text={o} /></button>
          ))}
        </div>
      )}
      {done && (
        <div className={cx('anim-in mt-4 rounded-xl p-4 text-[15px]', answered!.ok ? 'bg-ok/10' : 'bg-bad/[.08]')}>
          <div className={cx('mb-1 font-semibold', answered!.ok ? 'text-ok' : 'text-bad')}>{answered!.ok ? 'Corretto' : 'Non corretto'}</div>
          {!answered!.ok && inst.ans.kind === 'num' && <div className="mb-1">Risultato atteso: <b>{fmt(inst.ans.v)} {inst.ans.u}</b>. {answered!.v.startsWith('#') ? <Rich text={diagnose(nOpts[Number(answered!.v.slice(1))]?.v ?? 0, inst.ans.v, inst.errs).msg} /> : inst.errs && parseNum(answered!.v) !== null ? <Rich text={diagnose(parseNum(answered!.v)!, inst.ans.v, inst.errs).msg} /> : null}</div>}
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-muted">{inst.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
        </div>
      )}
    </div>
  )
}
