import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Atom, Check, Clock, Flag, FlaskConical, Flame, HelpCircle, ListChecks, Play, Radar, RotateCcw, Search, Shuffle, Target, Trophy, X as XIcon, Zap } from 'lucide-react'
import { Bar, Btn, Card, Empty, PageTitle, Pill, SectionTitle, Segmented, ask, cx, go } from '../components/ui'
import { FillInput } from '../components/content'
import { Rich } from '../lib/math'
import { SUBJECTS, TOPIC, TOPICS, unitsOf } from '../data'
import type { Subject, TopicRef } from '../data/types'
import { Item, buildExam, itemFromEx, itemFromQ, pickQuestions } from '../lib/items'
import { checkFill } from '../lib/answers'
import { SelfMark, gaps, getState, isDueQ, prog, recordAnswer, setSelf, setState, updateProgress, useStore, wrongTopics } from '../lib/store'
import { fmtClock } from '../lib/engine'
import { hash, newSeed, shuffle } from '../lib/rng'

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// ── quesito con feedback (o silenzioso, per la prova d’esame) ──
export interface ItemAns { choice?: number; text?: string; ok: boolean; typo?: boolean; skip?: boolean }
function grade(it: Item, a: { choice?: number; text?: string }): ItemAns {
  if (it.kind === 'fill') { const r = checkFill(a.text || '', it.answers!); return { text: a.text, ok: r !== 'no', typo: r === 'typo' } }
  return { choice: a.choice, ok: a.choice === it.correct }
}

export function ItemView({ it, ans, onAnswer, silent, selected, onSelect, allowSkip }: { it: Item; ans?: ItemAns; onAnswer?: (a: ItemAns) => void; silent?: boolean; selected?: { choice?: number; text?: string }; onSelect?: (s: { choice?: number; text?: string }) => void; allowSkip?: boolean }) {
  const done = !!ans && !silent
  const parts = it.kind === 'fill' ? it.text.split('____') : null
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-1.5"><Pill tone={it.kind === 'fill' ? 'primary' : 'muted'}>{it.kind === 'fill' ? 'Completamento · una parola' : it.tag}</Pill><span className="truncate text-[12px] text-muted">{TOPIC[it.topicId]?.title}</span></div>
      <div className="mb-4 text-[17px] font-medium leading-relaxed">
        {parts ? parts.map((p, i) => <span key={i}><Rich text={p} />{i < parts.length - 1 && <span className={cx('mx-1 inline-block min-w-[70px] border-b-2 px-1 text-center font-semibold uppercase', done ? (ans!.ok ? 'border-ok text-ok' : 'border-bad text-bad') : 'border-primary/50 text-primary')}>{done ? (ans!.ok ? ans!.text : it.solution) : silent && selected?.text ? selected.text : ' '}</span>}</span>) : <Rich text={it.text} />}
      </div>
      {it.kind === 'opt' ? (
        <div className="grid gap-2">
          {it.opts!.map((o, i) => {
            const chosen = silent ? selected?.choice === i : ans?.choice === i
            const right = i === it.correct
            return (
              <button key={i} disabled={done} onClick={() => (silent ? onSelect?.({ choice: selected?.choice === i ? undefined : i }) : onAnswer?.(grade(it, { choice: i })))}
                className={cx('flex min-h-[50px] items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-[15.5px] transition',
                  silent && chosen && 'border-primary bg-tint',
                  !done && !(silent && chosen) && 'border-line bg-surface hover:border-primary/50 active:scale-[.99]',
                  done && right && 'border-ok bg-ok/10', done && chosen && !right && 'border-bad bg-bad/10', done && !chosen && !right && 'border-line opacity-55')}>
                <span className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[12px] font-bold', silent && chosen ? 'bg-primary text-white' : 'bg-ink/5 text-muted')}>{'ABCDE'[i]}</span>
                <span className="flex-1"><Rich text={o} /></span>
                {done && right && <Check size={18} className="text-ok" />}
                {done && chosen && !right && <XIcon size={18} className="text-bad" />}
              </button>
            )
          })}
        </div>
      ) : silent ? (
        <input autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" value={selected?.text || ''} onChange={(e) => onSelect?.({ text: e.target.value })} placeholder="Una parola (lascia vuoto per non rispondere)"
          className="h-12 w-full rounded-xl border border-line bg-surface px-4 text-[16px] font-medium uppercase tracking-wide outline-none placeholder:normal-case placeholder:tracking-normal focus:border-primary" />
      ) : (
        <FillInput key={it.key} done={done} answered={ans ? { ok: ans.ok, v: ans.text || '' } : undefined} autoFocus onSubmit={(v) => onAnswer?.(grade(it, { text: v }))} />
      )}
      {!done && !silent && allowSkip && <button onClick={() => onAnswer?.({ ok: false, skip: true })} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted"><HelpCircle size={15} />Non lo so</button>}
      {done && (
        <div className={cx('anim-in mt-3 rounded-xl px-4 py-3 text-[15px]', ans!.ok ? 'bg-ok/10' : 'bg-bad/[.08]')}>
          <div className={cx('font-semibold', ans!.ok ? 'text-ok' : 'text-bad')}>{ans!.ok ? (ans!.typo ? `Accettata: si scrive ${it.solution}` : 'Corretto') : ans!.skip ? `Risposta: ${it.kind === 'fill' ? it.solution : ''}` : 'Non corretto'}</div>
          {!ans!.ok && it.kind === 'opt' && <div className="mt-0.5">Risposta giusta: <b><Rich text={it.solution} /></b></div>}
          {!ans!.ok && it.kind === 'fill' && !ans!.skip && <div className="mt-0.5">Risposta: <b>{it.solution}</b></div>}
          {!ans!.ok && <div className="mt-1 text-muted"><Rich text={it.exp} /></div>}
        </div>
      )}
    </div>
  )
}

// ── LAMPO: ripetizione velocissima ───────────────────────
type LItem = { type: 'rule'; topicId: string } | { type: 'q'; item: Item; rep: number }

function buildLampo(target: string, seed: number): { title: string; queue: LItem[] } {
  const st = getState()
  if (target === 'errori') {
    const wrong = Object.entries(st.qs).filter(([, s]) => s.b === 0 && s.w > 0).sort((a, b) => b[1].t - a[1].t).slice(0, 20)
    const items: LItem[] = []
    for (const [qid] of wrong) { const tid = qid.replace(/-(q|b)\d+$/, ''); const t = TOPIC[tid]; const q = t?.questions.find((x) => x.id === qid); if (q) items.push({ type: 'q', item: itemFromQ(q, tid, seed + hash(qid)), rep: 0 }) }
    return { title: 'Ripeti gli errori', queue: shuffle(items, seed) }
  }
  let ids: string[]
  let title: string
  if (target === 'segnate') { ids = Object.entries(st.self).filter(([, m]) => m !== 'ok').sort((a, b) => (a[1] === 'no' ? -1 : 1) - (b[1] === 'no' ? -1 : 1)).map(([id]) => id).slice(0, 6); title = 'Lampo sulle lacune segnate' }
  else if (target && TOPIC[target]) { ids = [target]; title = TOPIC[target].title }
  else { ids = gaps(st).slice(0, 4).map((g) => g.topicId); title = 'Lampo sulle lacune prioritarie' }
  const queue: LItem[] = []
  ids.forEach((id, k) => {
    const t = TOPIC[id]; if (!t) return
    queue.push({ type: 'rule', topicId: id })
    const n = ids.length === 1 ? 6 : 3
    const qs = pickQuestions(t, n, seed + k, (q) => (isDueQ(st.qs[q.id]) ? 3 : 0) + (q.fill ? 1.5 : 0) + (q.skill === 'applicazione' ? 1 : 0) + (st.qs[q.id]?.b >= 3 ? -2 : 0))
    const its: LItem[] = qs.map((q) => ({ type: 'q', item: itemFromQ(q, id, seed + hash(q.id)), rep: 0 }))
    if (t.exercises.length) its.splice(1, 0, { type: 'q', item: itemFromEx(t, t.exercises.length - 1, seed + k * 13), rep: 0 })
    if (ids.length === 1 && t.exercises.length > 1) its.push({ type: 'q', item: itemFromEx(t, 0, seed + 99), rep: 0 })
    queue.push(...its)
  })
  return { title, queue }
}

export function Lampo({ target = '' }: { target?: string }) {
  const [n, setN] = useState(0)
  return <LampoRun key={n} target={target} onRestart={() => setN((x) => x + 1)} />
}

function LampoRun({ target, onRestart }: { target: string; onRestart: () => void }) {
  const seed = useMemo(() => newSeed(), [target])
  const init = useMemo(() => buildLampo(target, seed), [target, seed])
  const [queue, setQueue] = useState<LItem[]>(init.queue)
  const [pos, setPos] = useState(0)
  const [ans, setAns] = useState<ItemAns | undefined>()
  const [stats, setStats] = useState({ ok: 0, wrong: 0, first: 0, streak: 0, best: 0 })
  const [start] = useState(Date.now())
  const [, tick] = useState(0)
  const [end, setEnd] = useState<number | null>(null)
  const records = useStore((s) => s.records)
  useEffect(() => { if (end) return; const i = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(i) }, [end])
  const cur = queue[pos]
  const finish = () => {
    const ms = Date.now() - start; setEnd(ms)
    const pace = stats.ok / Math.max(1, ms / 60000)
    setState((s) => ({ ...s, studyMs: s.studyMs + ms, records: { ...s.records, bestPace: Math.max(s.records.bestPace || 0, Math.round(pace * 10) / 10), bestStreak: Math.max(s.records.bestStreak || 0, stats.best), lampoCount: (s.records.lampoCount || 0) + 1 } }))
    const touched = new Set(queue.filter((q) => q.type === 'q').map((q) => (q as any).item.topicId as string))
    touched.forEach((id) => updateProgress(id, (p) => ({ ...p, lastReview: Date.now() })))
  }
  const next = () => { setAns(undefined); if (pos + 1 >= queue.length) finish(); else setPos(pos + 1) }
  const onAnswer = (a: ItemAns) => {
    if (cur.type !== 'q') return
    setAns(a)
    if (cur.item.qid) recordAnswer(cur.item.qid, a.ok)
    setStats((s) => { const streak = a.ok ? s.streak + 1 : 0; return { ok: s.ok + (a.ok ? 1 : 0), wrong: s.wrong + (a.ok ? 0 : 1), first: s.first + (a.ok && cur.rep === 0 ? 1 : 0), streak, best: Math.max(s.best, streak) } })
    if (!a.ok && cur.rep < 2) setQueue((q) => { const c = [...q]; c.splice(Math.min(c.length, pos + 3), 0, { ...cur, rep: cur.rep + 1, item: { ...cur.item, key: cur.item.key + '-r' + (cur.rep + 1) } }); return c })
    if (a.ok && !a.typo) setTimeout(next, 650)
  }
  const elapsed = (end ?? Date.now() - start)
  if (!init.queue.length) return (
    <div className="mx-auto max-w-xl">
      <PageTitle title="Lampo" sub="Ripetizione rapidissima delle tue lacune." />
      <Empty icon={<Zap size={20} />} title={target === 'errori' ? 'Nessun errore da ripetere' : 'Nessuna lacuna ancora'} text="Fai lo Scanner (5 minuti) o segna a mano gli argomenti che non sai: Lampo partirà da lì."
        action={<div className="flex flex-wrap justify-center gap-2"><Btn onClick={() => go('/scanner')} icon={<Radar size={16} />}>Scanner lacune</Btn><Btn variant="secondary" onClick={() => go('/segna')}>Segna a mano</Btn></div>} />
    </div>
  )
  if (end !== null) {
    const pace = stats.ok / Math.max(1, end / 60000)
    const isRecord = pace >= (records.bestPace || 0) - 0.05 && stats.ok >= 3
    const acc = Math.round((stats.first / Math.max(1, queue.filter((q) => q.type === 'q' && q.rep === 0).length)) * 100)
    return (
      <div className="mx-auto max-w-xl">
        <Card className="overflow-hidden">
          <div className="bg-tint p-6">
            <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-primary"><Zap size={15} />Lampo completato</div>
            <div className="mt-1 text-[30px] font-bold tabular-nums">{fmtClock(end)}</div>
            <div className="text-[15px] text-muted">{init.title}</div>
          </div>
          <div className="grid grid-cols-3 gap-3 p-5 text-center">
            <div><div className="text-[22px] font-bold tabular-nums">{acc}%</div><div className="text-[12px] text-muted">giuste al primo colpo</div></div>
            <div><div className="text-[22px] font-bold tabular-nums">{pace.toFixed(1).replace('.', ',')}</div><div className="text-[12px] text-muted">risposte giuste/min</div></div>
            <div><div className="text-[22px] font-bold tabular-nums">{stats.best}</div><div className="text-[12px] text-muted">serie migliore</div></div>
          </div>
          {isRecord && <div className="mx-5 mb-5 flex items-center gap-2 rounded-xl bg-warn/15 px-4 py-3 text-[14.5px] font-semibold text-[rgb(var(--warn))]"><Trophy size={17} />Nuovo record di velocità</div>}
        </Card>
        <p className="mt-4 text-[14px] text-muted">Le risposte sbagliate sono state ripetute finché non le hai azzeccate; quelle ancora fragili torneranno nel prossimo Lampo.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Btn onClick={() => (target === 'errori' ? onRestart() : go('/lampo/errori'))} icon={<RotateCcw size={16} />}>Ripeti gli errori</Btn>
          <Btn variant="secondary" onClick={() => go('/lacune')}>Le mie lacune</Btn>
        </div>
      </div>
    )
  }
  const total = queue.length
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center gap-3">
        <button aria-label="Esci" onClick={async () => { if (await ask('Interrompere il Lampo? Le risposte date restano registrate.', 'Interrompi')) go('/lacune') }} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted hover:bg-ink/5"><XIcon size={20} /></button>
        <div className="min-w-0 flex-1"><div className="truncate text-[14px] font-semibold">{init.title}</div><Bar value={(pos / total) * 100} className="mt-1.5" /></div>
        <div className="flex items-center gap-1 rounded-lg bg-ink/5 px-2.5 py-1.5 text-[13px] font-semibold tabular-nums text-muted"><Clock size={14} />{fmtClock(elapsed)}</div>
        {stats.streak >= 3 && <div className="flex items-center gap-1 rounded-lg bg-warn/15 px-2 py-1.5 text-[13px] font-bold text-[rgb(var(--warn))]"><Flame size={14} />{stats.streak}</div>}
      </div>
      {cur.type === 'rule' ? <RuleCard t={TOPIC[cur.topicId]} onGo={next} /> : (
        <Card className="anim-in p-5" key={cur.item.key}>
          {cur.rep > 0 && <Pill tone="warn" className="mb-2"><RotateCcw size={11} />Riprova</Pill>}
          <ItemView it={cur.item} ans={ans} onAnswer={onAnswer} allowSkip />
          {ans && (!ans.ok || ans.typo) && <Btn size="lg" className="mt-4 w-full" icon={<ArrowRight size={18} />} onClick={next}>Avanti</Btn>}
        </Card>
      )}
      <div className="mt-3 text-center text-[12.5px] text-muted">{stats.ok} giuste · {stats.wrong} da ripetere · record {String(records.bestPace ?? 0).replace('.', ',')} giuste/min</div>
    </div>
  )
}

function RuleCard({ t, onGo }: { t: TopicRef; onGo: () => void }) {
  const rules = t.concepts.filter((c) => c.level === 'must').slice(0, 3)
  const f = t.formulas[0]
  return (
    <Card className="anim-in p-5">
      <div className="text-[12px] font-semibold uppercase tracking-wide text-primary">Flash · 10 secondi</div>
      <div className="mt-1 text-[19px] font-bold leading-snug">{t.title}</div>
      <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">{rules.map((c) => <li key={c.id} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /><span><Rich text={c.rule} /></span></li>)}</ul>
      {f && <div className="mt-3 rounded-xl bg-bg px-3 py-2 text-[14px]"><span className="text-muted">{f.name}: </span><Rich text={`$${f.tex}$`} /></div>}
      <Btn size="lg" className="mt-4 w-full" icon={<Play size={16} fill="currentColor" />} onClick={onGo}>Vai alle domande</Btn>
    </Card>
  )
}

// ── SCANNER: una domanda per argomento ───────────────────
export function Scanner() {
  const [subj, setSubj] = useState<Subject | 'all'>('fis')
  const [units, setUnits] = useState<Record<string, boolean>>({})
  const [items, setItems] = useState<Item[] | null>(null)
  const [pos, setPos] = useState(0)
  const [ans, setAns] = useState<Record<number, ItemAns>>({})
  const [start, setStart] = useState(0)
  const [done, setDone] = useState(false)
  const st = useStore((s) => s)
  const pool = TOPICS.filter((t) => (subj === 'all' || t.subject === subj) && (Object.values(units).every((v) => !v) || units[t.unitId]))
  const begin = () => {
    const seed = newSeed()
    setItems(shuffle(pool, seed).map((t, k) => { const q = pickQuestions(t, 1, seed + k, (q) => (q.fill ? 1 : 0) + (q.skill === 'applicazione' ? 1 : 0) + (st.qs[q.id] ? -1 : 0))[0]; return itemFromQ(q, t.id, seed + k) }))
    setPos(0); setAns({}); setDone(false); setStart(Date.now())
  }
  const answer = (a: ItemAns) => {
    const it = items![pos]
    setAns((x) => ({ ...x, [pos]: a }))
    if (it.qid) recordAnswer(it.qid, a.ok)
    updateProgress(it.topicId, (p) => (p.sessions ? p : { ...p, diagScore: a.ok ? 100 : 0, lastReview: Date.now() }))
    if (a.ok && !a.typo) setTimeout(() => advance(), 550)
  }
  const advance = () => { if (pos + 1 >= items!.length) { setDone(true); setState((s) => ({ ...s, studyMs: s.studyMs + (Date.now() - start) })) } else setPos(pos + 1) }
  if (!items) return (
    <div className="mx-auto max-w-2xl">
      <PageTitle title="Scanner lacune" sub="Una domanda veloce per ogni argomento: in pochi minuti sai dove intervenire." />
      <Card className="space-y-5 p-5">
        <Segmented value={subj} onChange={(v) => { setSubj(v); setUnits({}) }} className="w-full" options={[{ v: 'fis', label: 'Fisica' }, { v: 'chim', label: 'Chimica' }, { v: 'all', label: 'Entrambe' }]} />
        {subj !== 'all' && (
          <div>
            <div className="mb-2 text-sm font-semibold">Unità (nessuna selezione = tutte)</div>
            <div className="flex flex-wrap gap-2">{unitsOf(subj).map((u) => <button key={u.id} onClick={() => setUnits({ ...units, [u.id]: !units[u.id] })} className={cx('rounded-xl border px-3 py-2 text-left text-[13px] font-semibold', units[u.id] ? 'border-primary bg-tint text-primary' : 'border-line text-muted')}>U{u.n} · {u.title.split(/[,:]/)[0]}</button>)}</div>
          </div>
        )}
        <div className="flex items-center justify-between rounded-xl bg-bg px-4 py-3 text-[14px]"><span><b>{pool.length}</b> domande · una per argomento</span><span className="text-muted">≈ {Math.max(1, Math.round(pool.length * 12 / 60))} min</span></div>
        <Btn size="lg" className="w-full" onClick={begin} icon={<Radar size={18} />}>Avvia lo scanner</Btn>
        <p className="text-[12.5px] text-muted">Rispondi d’istinto e usa “Non lo so” quando serve: un errore qui non penalizza, serve solo a trovare le lacune.</p>
      </Card>
    </div>
  )
  if (done) {
    const wrong = items.map((it, i) => ({ it, a: ans[i] })).filter((x) => !x.a?.ok)
    const right = items.length - wrong.length
    return (
      <div className="mx-auto max-w-2xl">
        <PageTitle title="Mappa delle lacune" sub={`${right}/${items.length} argomenti superati · ${fmtClock(Date.now() - start)}`} />
        <Bar value={(right / items.length) * 100} tone="auto" className="mb-5" />
        {wrong.length ? (
          <>
            <SectionTitle>{wrong.length} lacune trovate</SectionTitle>
            <div className="space-y-2">{wrong.map(({ it }) => (
              <Card key={it.key} className="flex items-center gap-3 p-3.5">
                <div className="min-w-0 flex-1"><div className="truncate font-medium">{TOPIC[it.topicId].title}</div><div className="text-[12px] text-muted">{SUBJECTS[TOPIC[it.topicId].subject].name} · U{TOPIC[it.topicId].unitN}</div></div>
                <Btn size="sm" variant="soft" onClick={() => go(`/lampo/${it.topicId}`)} icon={<Zap size={14} />}>Lampo</Btn>
              </Card>
            ))}</div>
            <div className="sticky bottom-[calc(70px+var(--sab))] mt-5 md:bottom-4"><Btn size="lg" className="w-full shadow-lg" onClick={() => go('/lampo')} icon={<Zap size={18} />}>Lampo sulle lacune trovate</Btn></div>
          </>
        ) : <Empty icon={<Trophy size={20} />} title="Nessuna lacuna in questo giro" text="Ottimo. Prova una prova d’esame completa per conferma." action={<Btn onClick={() => go('/esame')}>Prova d’esame</Btn>} />}
        <Btn variant="ghost" className="mt-3 w-full" onClick={() => setItems(null)}>Nuovo scanner</Btn>
      </div>
    )
  }
  const it = items[pos]
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center gap-3">
        <button aria-label="Esci" onClick={async () => { if (await ask('Interrompere lo scanner? Le risposte date restano registrate.', 'Interrompi')) setItems(null) }} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted hover:bg-ink/5"><XIcon size={20} /></button>
        <div className="flex-1"><div className="text-[13px] font-semibold text-muted">Scanner · {pos + 1} di {items.length}</div><Bar value={(pos / items.length) * 100} className="mt-1.5" /></div>
        <button onClick={() => { setDone(true) }} className="text-[13px] font-semibold text-primary">Termina</button>
      </div>
      <Card className="anim-in p-5" key={it.key}>
        <ItemView it={it} ans={ans[pos]} onAnswer={answer} allowSkip />
        {ans[pos] && (!ans[pos].ok || ans[pos].typo) && <Btn size="lg" className="mt-4 w-full" icon={<ArrowRight size={18} />} onClick={advance}>Avanti</Btn>}
      </Card>
    </div>
  )
}

// ── SEGNA: selezione manuale velocissima ─────────────────
export function Segna() {
  const [subj, setSubj] = useState<Subject>('fis')
  const [text, setText] = useState('')
  const self = useStore((s) => s.self)
  const nt = norm(text)
  const marked = Object.values(self).filter((m) => m !== 'ok').length
  const MARKS: { m: SelfMark; label: string; cls: string }[] = [
    { m: 'no', label: 'Non so', cls: 'border-bad bg-bad/10 text-bad' },
    { m: 'dubbio', label: 'Incerto', cls: 'border-warn bg-warn/15 text-[rgb(var(--warn))]' },
    { m: 'ok', label: 'So', cls: 'border-ok bg-ok/10 text-ok' },
  ]
  return (
    <div>
      <PageTitle title="Segna le lacune" sub="Tocca cosa non sai: bastano pochi secondi. Poi Lampo parte da lì." />
      <div className="sticky top-[calc(56px+var(--sat))] z-20 -mx-4 mb-4 space-y-2 bg-bg/90 px-4 pb-3 pt-1 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0">
        <Segmented value={subj} onChange={setSubj} className="w-full md:w-auto" options={[{ v: 'fis', label: 'Fisica' }, { v: 'chim', label: 'Chimica' }]} />
        <div className="flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3"><Search size={17} className="text-muted" /><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Cerca (es. Nernst, osmosi, leve)" className="h-full flex-1 bg-transparent text-[16px] outline-none" /></div>
      </div>
      <div className="space-y-4">
        {unitsOf(subj).map((u) => {
          const ts = u.topics.filter((t) => !nt || norm(t.title).includes(nt) || t.syl.some((s) => norm(s).includes(nt)))
          if (!ts.length) return null
          return (
            <Card key={u.id} className="overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-line bg-bg/60 px-4 py-2.5">
                <div className="min-w-0 text-[12.5px] font-semibold uppercase tracking-wide text-muted"><span className="truncate">U{u.n} · {u.title}</span></div>
                <div className="flex shrink-0 gap-1">
                  <button onClick={() => u.topics.forEach((t) => setSelf(t.id, 'no'))} className="rounded-lg px-2 py-1 text-[11.5px] font-semibold text-bad hover:bg-bad/10">Tutta: non so</button>
                  <button onClick={() => u.topics.forEach((t) => setSelf(t.id, null))} className="rounded-lg px-2 py-1 text-[11.5px] font-semibold text-muted hover:bg-ink/5">Azzera</button>
                </div>
              </div>
              {ts.map((t) => {
                const hit = nt ? t.syl.filter((s) => norm(s).includes(nt)) : []
                return (
                  <div key={t.id} className="border-b border-line px-4 py-3 last:border-0">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <button onClick={() => go(`/t/${t.id}`)} className="min-w-0 flex-1 text-left">
                        <div className="font-medium leading-snug">{t.title}</div>
                        <div className="line-clamp-1 text-[12px] text-muted">{hit.length ? `Trovato in: ${hit.join(' · ')}` : t.syl.join(' · ')}</div>
                      </button>
                      <div className="grid shrink-0 grid-cols-3 gap-1.5">
                        {MARKS.map((x) => (
                          <button key={x.m} onClick={() => setSelf(t.id, self[t.id] === x.m ? null : x.m)} className={cx('h-10 min-w-[72px] rounded-xl border px-2 text-[13px] font-semibold transition active:scale-95', self[t.id] === x.m ? x.cls : 'border-line text-muted')}>{x.label}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </Card>
          )
        })}
      </div>
      <div className="sticky bottom-[calc(70px+var(--sab))] mt-5 md:bottom-4">
        <Btn size="lg" className="w-full shadow-lg" disabled={!marked} onClick={() => go('/lampo/segnate')} icon={<Zap size={18} />}>{marked ? `Lampo sulle ${marked} segnate` : 'Segna almeno un argomento'}</Btn>
      </div>
    </div>
  )
}

// ── PROVA D’ESAME nel formato ufficiale ──────────────────
const EXAM_MS = 50 * 60000
export function Esame() {
  const [subj, setSubj] = useState<Subject>('fis')
  const [onlyGaps, setOnlyGaps] = useState(false)
  const [items, setItems] = useState<Item[] | null>(null)
  const [sel, setSel] = useState<Record<number, { choice?: number; text?: string }>>({})
  const [pos, setPos] = useState(0)
  const [start, setStart] = useState(0)
  const [result, setResult] = useState<ItemAns[] | null>(null)
  const [, tick] = useState(0)
  const exams = useStore((s) => s.exams)
  const st = useStore((s) => s)
  const gapIds = gaps(st).map((g) => g.topicId).filter((id) => TOPIC[id]?.subject === subj)
  const submitted = useRef(false)
  useEffect(() => { if (!items || result) return; const i = setInterval(() => { tick((x) => x + 1); if (Date.now() - start > EXAM_MS && !submitted.current) consegna() }, 1000); return () => clearInterval(i) })
  const begin = () => { submitted.current = false; setItems(buildExam(subj, newSeed(), onlyGaps && gapIds.length >= 3 ? gapIds : undefined)); setSel({}); setPos(0); setStart(Date.now()); setResult(null) }
  const answered = (i: number) => sel[i] && (sel[i].choice !== undefined || (sel[i].text || '').trim())
  const consegna = () => {
    if (!items || submitted.current) return
    submitted.current = true
    const res = items.map((it, i) => (answered(i) ? grade(it, sel[i]) : { ok: false, skip: true }))
    res.forEach((r, i) => { const it = items[i]; if (it.qid && !r.skip) recordAnswer(it.qid, r.ok) })
    const ok = res.filter((r) => r.ok).length; const blank = res.filter((r) => r.skip).length; const wrong = res.length - ok - blank
    const score = Math.round((ok - 0.1 * wrong) * 10) / 10
    setState((s) => ({ ...s, studyMs: s.studyMs + Math.min(EXAM_MS, Date.now() - start), exams: [{ date: Date.now(), subject: subj, score, ok, wrong, blank }, ...s.exams].slice(0, 30) }))
    setResult(res)
  }
  if (!items) return (
    <div className="mx-auto max-w-2xl">
      <PageTitle title="Prova d’esame" sub="Formato ufficiale 2026/27: 31 domande, 21 a risposta multipla e 10 a completamento, 50 minuti." />
      <Card className="space-y-5 p-5">
        <Segmented value={subj} onChange={setSubj} className="w-full" options={[{ v: 'fis', label: 'Fisica' }, { v: 'chim', label: 'Chimica' }]} />
        <div className="grid grid-cols-3 gap-2 text-center text-[13px]">
          <div className="rounded-xl bg-ok/10 p-3"><div className="text-[18px] font-bold text-ok">+1</div>corretta</div>
          <div className="rounded-xl bg-bad/10 p-3"><div className="text-[18px] font-bold text-bad">−0,1</div>errata</div>
          <div className="rounded-xl bg-ink/5 p-3"><div className="text-[18px] font-bold">0</div>omessa</div>
        </div>
        <label className={cx('flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-[14.5px]', gapIds.length >= 3 ? 'border-line' : 'border-line opacity-50')}>
          <span>Solo dagli argomenti con lacune ({gapIds.length})</span>
          <input type="checkbox" disabled={gapIds.length < 3} checked={onlyGaps} onChange={(e) => setOnlyGaps(e.target.checked)} className="h-5 w-5 accent-[rgb(var(--primary))]" />
        </label>
        <Btn size="lg" className="w-full" onClick={begin} icon={<Flag size={18} />}>Inizia la prova (50:00)</Btn>
        <p className="text-[12.5px] text-muted">Nessun feedback durante la prova, come in aula. Puoi muoverti tra le domande e lasciarne in bianco; i calcoli hanno 5 opzioni per non perdere tempo, i completamenti richiedono una parola.</p>
      </Card>
      {exams.length > 0 && <section className="mt-6"><SectionTitle>Prove svolte</SectionTitle><Card>{exams.slice(0, 6).map((e, i) => <div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 text-[14px] last:border-0"><span>{SUBJECTS[e.subject].name} · {new Date(e.date).toLocaleDateString('it-IT')}</span><span className="tabular-nums"><b className={e.score >= 18 ? 'text-ok' : 'text-bad'}>{String(e.score).replace('.', ',')}</b>/31 · {e.ok}✓ {e.wrong}✗ {e.blank}○</span></div>)}</Card></section>}
    </div>
  )
  if (result) {
    const ok = result.filter((r) => r.ok).length; const blank = result.filter((r) => r.skip).length; const wrong = result.length - ok - blank
    const score = Math.round((ok - 0.1 * wrong) * 10) / 10
    const errs = items.map((it, i) => ({ it, r: result[i], i })).filter((x) => !x.r.ok)
    return (
      <div className="mx-auto max-w-2xl">
        <Card className="overflow-hidden">
          <div className={cx('p-6', score >= 18 ? 'bg-ok/10' : 'bg-bad/[.07]')}>
            <div className="text-[13px] font-semibold uppercase tracking-wide text-muted">Prova d’esame · {SUBJECTS[subj].name}</div>
            <div className={cx('mt-1 text-[34px] font-bold tabular-nums', score >= 18 ? 'text-ok' : 'text-bad')}>{String(score).replace('.', ',')} <span className="text-[18px] text-muted">/ 31</span></div>
            <div className="text-[14.5px] text-muted">{score >= 18 ? 'Sufficiente (soglia 18)' : `Mancano ${String(Math.round((18 - score) * 10) / 10).replace('.', ',')} punti alla soglia di 18`} · {fmtClock(Math.min(EXAM_MS, Date.now() - start))}</div>
          </div>
          <div className="grid grid-cols-3 gap-3 p-5 text-center"><div><div className="text-[20px] font-bold text-ok">{ok}</div><div className="text-[12px] text-muted">corrette</div></div><div><div className="text-[20px] font-bold text-bad">{wrong}</div><div className="text-[12px] text-muted">errate (−{String(Math.round(wrong) / 10).replace('.', ',')})</div></div><div><div className="text-[20px] font-bold">{blank}</div><div className="text-[12px] text-muted">omesse</div></div></div>
        </Card>
        <div className="mt-4 grid gap-2 sm:grid-cols-2"><Btn onClick={() => go('/lampo/errori')} icon={<Zap size={16} />}>Lampo sugli errori</Btn><Btn variant="secondary" onClick={() => setItems(null)} icon={<RotateCcw size={16} />}>Nuova prova</Btn></div>
        {errs.length > 0 && <section className="mt-6"><SectionTitle>Correzione</SectionTitle><div className="space-y-3">{errs.map(({ it, r, i }) => (
          <Card key={it.key} className="p-4">
            <div className="mb-1 flex items-center gap-2 text-[12px] text-muted"><b>{i + 1}.</b>{TOPIC[it.topicId].title}{r.skip ? <Pill>omessa</Pill> : <Pill tone="bad">errata</Pill>}</div>
            <div className="text-[15px]"><Rich text={it.text} /></div>
            <div className="mt-2 text-[14.5px]">Risposta: <b><Rich text={it.solution} /></b>{!r.skip && sel[i] && <span className="text-muted"> · tu: <Rich text={it.kind === 'fill' ? (sel[i].text || '').toUpperCase() : it.opts![sel[i].choice!]} /></span>}</div>
            <div className="mt-1 text-[13.5px] text-muted"><Rich text={it.exp} /></div>
          </Card>
        ))}</div></section>}
      </div>
    )
  }
  const left = Math.max(0, EXAM_MS - (Date.now() - start))
  const nAns = items.filter((_, i) => answered(i)).length
  return (
    <div className="mx-auto max-w-2xl">
      <div className="sticky top-[calc(56px+var(--sat))] z-20 -mx-4 mb-3 bg-bg/95 px-4 pb-2 pt-1 backdrop-blur md:top-0">
        <div className="flex items-center justify-between gap-3">
          <div className="text-[13px] font-semibold text-muted">Domanda {pos + 1}/31 · {pos < 21 ? 'risposta multipla' : 'completamento'}</div>
          <div className={cx('flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[14px] font-bold tabular-nums', left < 5 * 60000 ? 'bg-bad/15 text-bad' : 'bg-ink/5')}><Clock size={14} />{fmtClock(left)}</div>
        </div>
        <div className="no-scrollbar mt-2 flex gap-1 overflow-x-auto pb-1">
          {items.map((_, i) => <button key={i} onClick={() => setPos(i)} className={cx('h-8 w-8 shrink-0 rounded-lg text-[12px] font-semibold', i === pos ? 'bg-primary text-white' : answered(i) ? 'bg-tint text-primary' : 'bg-ink/5 text-muted', i === 21 && 'ml-2')}>{i + 1}</button>)}
        </div>
      </div>
      <Card className="p-5" key={items[pos].key}>
        <ItemView it={items[pos]} silent selected={sel[pos]} onSelect={(s) => setSel((x) => ({ ...x, [pos]: s }))} />
      </Card>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Btn variant="secondary" disabled={pos === 0} onClick={() => setPos(pos - 1)} icon={<ArrowLeft size={16} />}>Indietro</Btn>
        {pos < 30 ? <Btn onClick={() => setPos(pos + 1)}>Avanti <ArrowRight size={16} /></Btn> : <Btn variant="ok" onClick={async () => { if (await ask(`Consegnare la prova? Hai risposto a ${nAns} domande su 31.`, 'Consegna')) consegna() }}>Consegna</Btn>}
      </div>
      <button onClick={async () => { if (await ask(`Consegnare ora? Hai risposto a ${nAns} domande su 31; le altre saranno omesse.`, 'Consegna')) consegna() }} className="mt-4 w-full text-center text-sm font-semibold text-primary">Consegna ora ({nAns}/31)</button>
    </div>
  )
}

/** Riquadro “azioni veloci” riusato in Home e Lacune */
export function FastActions() {
  const nErr = useStore((s) => Object.values(s.qs).filter((q) => q.b === 0 && q.w > 0).length)
  const nGaps = useStore((s) => gaps(s).length)
  const A = [
    { to: '/scanner', icon: <Radar size={20} />, t: 'Scanner lacune', d: '1 domanda per argomento' },
    { to: '/segna', icon: <ListChecks size={20} />, t: 'Segna a mano', d: 'So · Incerto · Non so' },
    { to: '/lampo', icon: <Zap size={20} />, t: 'Lampo', d: nGaps ? `${Math.min(4, nGaps)} lacune, 3–5 min` : 'Ripasso flash' },
    { to: '/lampo/errori', icon: <RotateCcw size={20} />, t: 'Ripeti errori', d: nErr ? `${nErr} da rifare` : 'Nessun errore' },
    { to: '/esame', icon: <Flag size={20} />, t: 'Prova d’esame', d: '31 domande · 50 min' },
  ]
  return (
    <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-5 md:px-0">
      {A.map((a) => (
        <Card key={a.to} as="button" onClick={() => go(a.to)} className="!w-[148px] shrink-0 snap-start p-4 md:!w-auto">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">{a.icon}</div>
          <div className="font-semibold leading-tight">{a.t}</div>
          <div className="mt-0.5 text-[12px] text-muted">{a.d}</div>
        </Card>
      ))}
    </div>
  )
}
void Atom; void FlaskConical; void Target; void Shuffle; void prog; void wrongTopics
