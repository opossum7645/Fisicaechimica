import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { onSyncStatus, syncStatus } from '../lib/cloud'
import { isFramed, isIOS, useInstall } from '../lib/pwa'
import { ArrowRight, Atom, Bookmark, Download, FlaskConical, Moon, Play, RotateCcw, Search, Shuffle, Sigma, Star, Sun, Target, Timer, Trash2, Upload } from 'lucide-react'
import { Bar, Btn, Card, Empty, PageTitle, Pill, Ring, SectionTitle, Segmented, StatusBadge, ask, cx, go } from '../components/ui'
import { ConceptCard, FormulaCard, QuestionView } from '../components/content'
import { FORMULAS, SUBJECTS, TOPIC, TOPICS, unitsOf } from '../data'
import type { Question, Subject } from '../data/types'
import { LEVEL_LABEL, MODE_INFO, State, errLabel, exportData, gaps, importData, prog, resetAll, setState, statusOf, subjectStats, updateProgress, useStore } from '../lib/store'
import { fmtMin } from '../lib/engine'
import { Rich } from '../lib/math'
import { hash, newSeed, shuffle } from '../lib/rng'
import { startSession } from './Program'
import { FastActions } from './Fast'
import { SKILL_LABEL } from './TopicPage'

// ── Le mie lacune + ripasso mirato ───────────────────────
export function Gaps() {
  const s = useStore((x) => x)
  const g = gaps(s)
  const due = TOPICS.filter((t) => { const p = s.progress[t.id]; return p?.status === 'acquired' && p.lastReview && Date.now() - p.lastReview > 7 * 86400000 })
  return (
    <div>
      <PageTitle title="Le mie lacune" sub="Trovale in pochi minuti, segnale a mano, chiudile con Lampo." />
      <div className="mb-6"><FastActions /></div>
      {g.length === 0 ? (
        <Empty icon={<Target size={20} />} title={s.history.length ? 'Nessuna lacuna aperta' : 'Ancora nessun dato'} text={s.history.length ? 'Tutti gli argomenti affrontati risultano acquisiti. Prova una simulazione mista per scoprire nuove lacune.' : 'Fai una diagnosi su un argomento o una simulazione: qui compariranno le lacune ordinate per priorità.'}
          action={<div className="flex flex-wrap justify-center gap-2"><Btn onClick={() => go('/colma')}>Colma una lacuna</Btn><Btn variant="secondary" onClick={() => go('/simulazione')}>Simulazione</Btn></div>} />
      ) : (
        <>
          <Card className="mb-6 flex flex-col gap-3 p-5 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[17px] font-semibold"><Shuffle size={18} className="text-primary" />Ripasso mirato</div>
              <p className="mt-1 text-[14px] text-muted">Un mini-test che riprende solo gli argomenti in cui hai difficoltà, iniziando dai più urgenti.</p>
            </div>
            <Btn onClick={() => go('/simulazione/lacune')} icon={<Play size={16} fill="currentColor" />}>Avvia ripasso</Btn>
          </Card>
          <SectionTitle>{g.length} {g.length === 1 ? 'argomento' : 'argomenti'} da recuperare</SectionTitle>
          <div className="space-y-2">
            {g.map((x, i) => {
              const t = TOPIC[x.topicId]; const p = prog(s, x.topicId)
              return (
                <Card key={x.topicId} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={cx('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold', i < 3 ? 'bg-warn/15 text-[rgb(var(--warn))]' : 'bg-ink/5 text-muted')}>{i + 1}</div>
                    <button onClick={() => go(`/t/${t.id}`)} className="min-w-0 flex-1 text-left">
                      <div className="flex flex-wrap items-center gap-2 font-semibold">{t.title}<StatusBadge status={p.status} /></div>
                      <div className="text-[12.5px] text-muted">{SUBJECTS[t.subject].name} · Unità {t.unitN}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">{x.reasons.map((r) => <Pill key={r} tone="muted">{r}</Pill>)}</div>
                    </button>
                    <Ring value={p.mastery} size={44} stroke={4} />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Btn size="sm" onClick={() => go(`/lampo/${t.id}`)} icon={<Play size={13} fill="currentColor" />}>Lampo 3 min</Btn>
                    <Btn size="sm" variant="soft" onClick={() => startSession(t.id, p.mastery < 40 ? 'completa' : 'rapida')}>Recupero {p.mastery < 40 ? 'completo' : 'rapido'}</Btn>
                    <Btn size="sm" variant="ghost" onClick={() => go(`/t/${t.id}`)}>Scheda</Btn>
                  </div>
                </Card>
              )
            })}
          </div>
        </>
      )}
      {due.length > 0 && (
        <section className="mt-8">
          <SectionTitle>Da ripassare per non dimenticare</SectionTitle>
          <div className="grid gap-2 md:grid-cols-2">{due.map((t) => <Card key={t.id} as="button" onClick={() => startSession(t.id, 'rapida')} className="flex items-center gap-3 p-4"><div className="min-w-0 flex-1"><div className="truncate font-medium">{t.title}</div><div className="text-[12px] text-muted">Ultimo ripasso {new Date(s.progress[t.id].lastReview!).toLocaleDateString('it-IT')}</div></div><Play size={16} className="text-primary" /></Card>)}</div>
        </section>
      )}
    </div>
  )
}

// ── Progressi ────────────────────────────────────────────
export function Progress() {
  const s = useStore((x) => x)
  const [subj, setSubj] = useState<Subject>('fis')
  const st = subjectStats(s, subj)
  const errTot: Record<string, number> = {}
  Object.values(s.progress).forEach((p) => Object.entries(p.errors).forEach(([k, v]) => { errTot[k] = (errTot[k] || 0) + v }))
  const errs = Object.entries(errTot).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
  return (
    <div>
      <PageTitle title="Progressi" sub="Padronanza misurata per argomento e per competenza." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card className="p-4"><div className="text-[12.5px] text-muted">Tempo totale</div><div className="mt-1 text-[22px] font-bold">{fmtMin(s.studyMs)}</div></Card>
        <Card className="p-4"><div className="text-[12.5px] text-muted">Sessioni completate</div><div className="mt-1 text-[22px] font-bold">{s.history.length}</div></Card>
        <Card className="p-4"><div className="text-[12.5px] text-muted">Fisica</div><div className="mt-1 text-[22px] font-bold">{subjectStats(s, 'fis').mastery}%</div></Card>
        <Card className="p-4"><div className="text-[12.5px] text-muted">Chimica</div><div className="mt-1 text-[22px] font-bold">{subjectStats(s, 'chim').mastery}%</div></Card>
      </div>

      {errs.length > 0 && (
        <section className="mt-6">
          <SectionTitle>Errori ricorrenti</SectionTitle>
          <Card className="p-4">{errs.map(([k, v]) => <div key={k} className="flex items-center gap-3 py-1.5"><span className="w-56 shrink-0 text-[14px]">{errLabel(k)}</span><Bar value={(v / errs[0][1]) * 100} tone="warn" /><span className="w-8 text-right text-[13px] tabular-nums text-muted">{v}</span></div>)}</Card>
        </section>
      )}

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <Segmented value={subj} onChange={setSubj} options={[{ v: 'fis', label: 'Fisica' }, { v: 'chim', label: 'Chimica' }]} />
          <span className="text-[13px] text-muted">{st.acq}/{st.total} acquisiti</span>
        </div>
        <div className="space-y-4">
          {unitsOf(subj).map((u) => (
            <Card key={u.id} className="p-4">
              <div className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-muted">Unità {u.n} · {u.title}</div>
              <div className="space-y-3">
                {u.topics.map((t) => { const p = prog(s, t.id); return (
                  <button key={t.id} onClick={() => go(`/t/${t.id}`)} className="block w-full text-left">
                    <div className="mb-1 flex items-center gap-2"><span className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{t.title}</span><StatusBadge status={p.status} /><span className="w-10 text-right text-[13px] tabular-nums text-muted">{p.mastery}%</span></div>
                    <div className="grid grid-cols-4 gap-1.5">{(Object.keys(SKILL_LABEL) as (keyof typeof SKILL_LABEL)[]).map((k) => <div key={k} title={SKILL_LABEL[k]}><Bar value={Math.max(0, p.skills[k])} tone="auto" /></div>)}</div>
                  </button>
                ) })}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-1.5 text-[10.5px] text-muted"><span>Teoria</span><span>Formule</span><span>Applicazione</span><span>Esercizi</span></div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <SectionTitle>Storico sessioni</SectionTitle>
        {s.history.length === 0 ? <Empty icon={<Timer size={20} />} title="Nessuna sessione" text="Le sessioni completate compariranno qui con esito e durata." /> : (
          <Card>{s.history.slice(0, 20).map((h) => TOPIC[h.topicId] && (
            <button key={h.id} onClick={() => go(`/t/${h.topicId}`)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left last:border-0">
              <div className="min-w-0 flex-1"><div className="truncate font-medium">{TOPIC[h.topicId].title}</div><div className="text-[12px] text-muted">{new Date(h.start).toLocaleString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · {MODE_INFO[h.mode].label} · {fmtMin(h.ms)} · {h.score}%</div></div>
              <Pill tone={h.level === 'acq' ? 'ok' : h.level === 'via' ? 'warn' : 'bad'}>{LEVEL_LABEL[h.level]}</Pill>
            </button>
          ))}</Card>
        )}
      </section>
    </div>
  )
}

// ── Formulario generale ──────────────────────────────────
export function Formulary() {
  const [subj, setSubj] = useState<Subject>('fis')
  const [text, setText] = useState('')
  const [onlyFav, setOnlyFav] = useState(false)
  const fav = useStore((s) => s.favF)
  const nt = text.toLowerCase()
  return (
    <div>
      <PageTitle title="Formulario" sub="Tutte le formule fondamentali, divise per argomento." />
      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center">
        <Segmented value={subj} onChange={setSubj} options={[{ v: 'fis', label: 'Fisica' }, { v: 'chim', label: 'Chimica' }]} />
        <div className="flex h-11 w-full shrink-0 items-center gap-2 rounded-xl border border-line bg-surface px-3 md:w-auto md:flex-1"><Search size={17} className="text-muted" /><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Cerca una formula o una legge" className="h-full flex-1 bg-transparent text-[16px] outline-none" /></div>
        <button onClick={() => setOnlyFav(!onlyFav)} className={cx('flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold', onlyFav ? 'border-warn bg-warn/10 text-[rgb(var(--warn))]' : 'border-line bg-surface text-muted')}><Star size={16} fill={onlyFav ? 'currentColor' : 'none'} />Preferite</button>
      </div>
      {unitsOf(subj).map((u) => {
        const topics = u.topics.map((t) => ({ t, fs: t.formulas.filter((f) => (!nt || f.name.toLowerCase().includes(nt) || t.title.toLowerCase().includes(nt)) && (!onlyFav || fav.includes(`${t.id}/${f.id}`))) })).filter((x) => x.fs.length)
        if (!topics.length) return null
        return (
          <section key={u.id} className="mb-8">
            <SectionTitle>Unità {u.n} · {u.title}</SectionTitle>
            {topics.map(({ t, fs }) => (
              <div key={t.id} className="mb-5">
                <button onClick={() => go(`/t/${t.id}`)} className="mb-2 text-[15px] font-semibold hover:text-primary">{t.title} <ArrowRight size={14} className="inline" /></button>
                <div className="grid gap-3 xl:grid-cols-2">{fs.map((f) => <FormulaCard key={f.id} f={f} favKey={`${t.id}/${f.id}`} compact />)}</div>
              </div>
            ))}
          </section>
        )
      })}
      {onlyFav && !FORMULAS.some((f) => fav.includes(f.key) && TOPIC[f.topicId].subject === subj) && <Empty icon={<Star size={20} />} title="Nessuna formula preferita" text="Tocca ★ su una formula per salvarla qui." />}
    </div>
  )
}

// ── Salvati ──────────────────────────────────────────────
export function Saved() {
  const s = useStore((x) => x)
  const fs = s.favF.map((k) => { const [tid, fid] = k.split('/'); const t = TOPIC[tid]; const f = t?.formulas.find((x) => x.id === fid); return f && { k, t, f } }).filter(Boolean) as any[]
  const cs = s.favC.map((k) => { const [tid, cid] = k.split('/'); const t = TOPIC[tid]; const c = t?.concepts.find((x) => x.id === cid); return c && { k, t, c } }).filter(Boolean) as any[]
  const [tab, setTab] = useState<'f' | 'c'>('f')
  return (
    <div>
      <PageTitle title="Salvati" sub="I tuoi segnalibri: formule e concetti da tenere a portata di mano." />
      <Segmented value={tab} onChange={setTab} className="mb-4" options={[{ v: 'f', label: `Formule (${fs.length})` }, { v: 'c', label: `Concetti (${cs.length})` }]} />
      {tab === 'f' && (fs.length ? <div className="grid gap-3 xl:grid-cols-2">{fs.map(({ k, t, f }) => <div key={k}><div className="mb-1 text-[12px] text-muted">{t.title}</div><FormulaCard f={f} favKey={k} compact /></div>)}</div>
        : <Empty icon={<Star size={20} />} title="Nessuna formula salvata" text="Durante le sessioni o nel formulario tocca ★ per salvare una formula." action={<Btn variant="secondary" onClick={() => go('/formulario')}>Apri il formulario</Btn>} />)}
      {tab === 'c' && (cs.length ? <div className="space-y-3">{cs.map(({ k, t, c }) => <div key={k}><div className="mb-1 text-[12px] text-muted">{t.title}</div><ConceptCard c={c} favKey={k} defaultOpen={false} /></div>)}</div>
        : <Empty icon={<Bookmark size={20} />} title="Nessun concetto salvato" text="Nelle micro-lezioni tocca il segnalibro per salvare un concetto." />)}
    </div>
  )
}

// ── Simulazione rapida / ripasso mirato ──────────────────
interface SimQ { topicId: string; q: Question }
function buildSim(scope: Subject | 'mix' | 'lacune', n: number, st: State): SimQ[] {
  const seed = newSeed()
  if (scope === 'lacune') {
    const g = gaps(st).slice(0, 6)
    const per = Math.max(2, Math.ceil(n / Math.max(1, g.length)))
    const out = g.flatMap((x) => shuffle(TOPIC[x.topicId].questions, seed + hash(x.topicId)).slice(0, per).map((q) => ({ topicId: x.topicId, q })))
    return shuffle(out, seed).slice(0, n)
  }
  const topics = TOPICS.filter((t) => scope === 'mix' || t.subject === scope)
  const chosenTopics = shuffle(topics, seed).slice(0, n)
  return chosenTopics.map((t, i) => ({ topicId: t.id, q: shuffle(t.questions.filter((q) => q.skill !== 'teoria' || i % 2 === 0), seed + i)[0] || t.questions[0] }))
}

export function Simulation({ preset }: { preset?: string }) {
  const st = useStore((x) => x)
  const [scope, setScope] = useState<Subject | 'mix' | 'lacune'>(preset === 'lacune' ? 'lacune' : 'mix')
  const [n, setN] = useState(10)
  const [items, setItems] = useState<SimQ[] | null>(null)
  const [ans, setAns] = useState<Record<number, { ok: boolean; v: string }>>({})
  const [cur, setCur] = useState(0)
  const [start, setStart] = useState(0)
  const [done, setDone] = useState(false)
  const seed = useRef(newSeed())
  const hasGaps = gaps(st).length > 0
  const begin = () => { const it = buildSim(scope, n, st); if (!it.length) return; setItems(it); setAns({}); setCur(0); setDone(false); setStart(Date.now()); seed.current = newSeed() }
  const finish = () => {
    if (!items) return
    const ok = items.filter((_, i) => ans[i]?.ok).length
    items.forEach((x, i) => updateProgress(x.topicId, (p) => ({ ...p, simTot: p.simTot + 1, simOk: p.simOk + (ans[i]?.ok ? 1 : 0), errors: ans[i]?.ok ? p.errors : { ...p.errors, [x.q.skill === 'teoria' ? 'teoria' : x.q.skill === 'formule' ? 'formula' : 'applicazione']: (p.errors[x.q.skill === 'teoria' ? 'teoria' : x.q.skill === 'formule' ? 'formula' : 'applicazione'] || 0) + 1 } })))
    setState((s) => ({ ...s, studyMs: s.studyMs + (Date.now() - start), sims: [{ date: Date.now(), subject: scope === 'lacune' ? 'mix' : scope, ok, tot: items.length }, ...s.sims].slice(0, 50) }))
    setDone(true)
  }
  if (!items) return (
    <div className="mx-auto max-w-2xl">
      <PageTitle title={scope === 'lacune' ? 'Ripasso mirato' : 'Simulazione rapida'} sub="Mini-test con domande da tutto il programma: verifica cosa regge davvero." />
      <Card className="space-y-5 p-5">
        <div>
          <div className="mb-2 text-sm font-semibold">Contenuto</div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {([['mix', 'Misto', <Shuffle size={17} />], ['fis', 'Fisica', <Atom size={17} />], ['chim', 'Chimica', <FlaskConical size={17} />], ['lacune', 'Le mie lacune', <Target size={17} />]] as const).map(([k, l, ic]) => (
              <button key={k} disabled={k === 'lacune' && !hasGaps} onClick={() => setScope(k as any)} className={cx('flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold disabled:opacity-40', scope === k ? 'border-primary bg-tint text-primary' : 'border-line')}>{ic}{l}</button>
            ))}
          </div>
          {!hasGaps && <div className="mt-2 text-[12.5px] text-muted">“Le mie lacune” si attiva dopo la prima diagnosi o simulazione.</div>}
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold">Numero di domande</div>
          <Segmented value={String(n) as any} onChange={(v) => setN(Number(v))} options={[{ v: '5', label: '5' }, { v: '10', label: '10' }, { v: '20', label: '20' }]} />
        </div>
        <Btn size="lg" className="w-full" onClick={begin} icon={<Play size={17} fill="currentColor" />}>Inizia</Btn>
      </Card>
      {st.sims.length > 0 && (
        <section className="mt-6"><SectionTitle>Ultime simulazioni</SectionTitle>
          <Card>{st.sims.slice(0, 5).map((x, i) => <div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 text-[14px] last:border-0"><span>{x.subject === 'mix' ? 'Misto' : SUBJECTS[x.subject].name} · {new Date(x.date).toLocaleDateString('it-IT')}</span><b className="tabular-nums">{x.ok}/{x.tot}</b></div>)}</Card>
        </section>
      )}
    </div>
  )
  if (done) {
    const ok = items.filter((_, i) => ans[i]?.ok).length
    const wrong = items.map((x, i) => ({ ...x, i })).filter((x) => !ans[x.i]?.ok)
    const bySubj = (['fis', 'chim'] as Subject[]).map((k) => { const its = items.filter((x) => TOPIC[x.topicId].subject === k); return { k, ok: its.filter((x) => ans[items.indexOf(x)]?.ok).length, tot: its.length } }).filter((x) => x.tot)
    return (
      <div className="mx-auto max-w-2xl">
        <PageTitle title="Risultato" sub={`${fmtMin(Date.now() - start)} · ${items.length} domande`} />
        <Card className="flex items-center gap-5 p-5"><Ring value={(ok / items.length) * 100} size={72} stroke={6} /><div><div className="text-[26px] font-bold">{ok}/{items.length}</div>{bySubj.map((b) => <div key={b.k} className="text-[14px] text-muted">{SUBJECTS[b.k].name}: {b.ok}/{b.tot}</div>)}</div></Card>
        {wrong.length > 0 && <section className="mt-6"><SectionTitle>Da rivedere</SectionTitle>
          <div className="space-y-2">{wrong.map((x) => <Card key={x.i} className="p-4"><div className="text-[12px] text-muted">{TOPIC[x.topicId].title}</div><div className="mt-1 text-[15px]"><Rich text={x.q.q} /></div><div className="mt-2 flex gap-2"><Btn size="sm" variant="soft" onClick={() => startSession(x.topicId, 'rapida')}>Recupera (15 min)</Btn><Btn size="sm" variant="ghost" onClick={() => go(`/t/${x.topicId}`)}>Scheda</Btn></div></Card>)}</div>
        </section>}
        <div className="mt-6 grid gap-2 sm:grid-cols-2"><Btn onClick={begin} icon={<RotateCcw size={16} />}>Nuova simulazione</Btn><Btn variant="secondary" onClick={() => go('/lacune')}>Le mie lacune</Btn></div>
      </div>
    )
  }
  const x = items[cur]
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center justify-between text-[13px] font-semibold text-muted"><span>Domanda {cur + 1} di {items.length}</span><span>{SUBJECTS[TOPIC[x.topicId].subject].name} · {TOPIC[x.topicId].title}</span></div>
      <Bar value={(cur / items.length) * 100} className="mb-4" />
      <Card className="p-5"><QuestionView key={cur} q={x.q} seed={seed.current + cur} answered={ans[cur]} onAnswer={(r) => setAns({ ...ans, [cur]: r })} /></Card>
      {ans[cur] && <Btn size="lg" className="mt-4 w-full" icon={<ArrowRight size={18} />} onClick={() => (cur < items.length - 1 ? setCur(cur + 1) : finish())}>{cur < items.length - 1 ? 'Avanti' : 'Vedi il risultato'}</Btn>}
      <button onClick={async () => { if (await ask('Interrompere la simulazione? Le risposte date non verranno salvate.', 'Interrompi', true)) setItems(null) }} className="mt-4 w-full text-center text-sm font-medium text-muted">Interrompi</button>
    </div>
  )
}

// ── Impostazioni ─────────────────────────────────────────
export function Settings() {
  const s = useStore((x) => x)
  const [msg, setMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const sync = useSyncExternalStore(onSyncStatus, syncStatus)
  const [paste, setPaste] = useState('')
  const download = async () => {
    const d = new Date(); const name = `cram-progressi-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`
    if (!isFramed()) {
      const blob = new Blob([exportData()], { type: 'application/json' })
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 2000); setMsg('File di backup scaricato.'); return
    }
    try {
      const dl = await (window as any).claude?.use?.('downloads')
      if (dl) { await dl.save({ filename: name, data: exportData() }); setMsg('File di backup salvato.'); return }
    } catch { /* rifiutato: si prova con gli appunti */ }
    try { await navigator.clipboard.writeText(exportData()); setMsg('Backup copiato negli appunti: incollalo in una nota per conservarlo.') } catch { setMsg('Esportazione non disponibile in questa vista.') }
  }
  return (
    <div className="mx-auto max-w-2xl">
      <PageTitle title="Impostazioni" />
      <Card className="divide-y divide-line">
        <div className="p-4">
          <label className="text-sm font-semibold" htmlFor="nm">Il tuo nome</label>
          <input id="nm" value={s.name} maxLength={30} onChange={(e) => setState((x) => ({ ...x, name: e.target.value }))} placeholder="Come ti chiami?" className="mt-2 h-11 w-full rounded-xl border border-line bg-bg px-3 text-[16px] outline-none focus:border-primary" />
        </div>
        <div className="flex items-center justify-between gap-3 p-4">
          <div><div className="text-sm font-semibold">Risposte numeriche</div><div className="text-[12.5px] text-muted">5 opzioni come all’esame, o calcolo libero</div></div>
          <Segmented value={s.answerMode} onChange={(v) => setState((x) => ({ ...x, answerMode: v }))} options={[{ v: 'opzioni', label: 'Opzioni' }, { v: 'calcolo', label: 'Calcolo' }]} />
        </div>
        <div className="flex items-center justify-between gap-3 p-4">
          <div><div className="text-sm font-semibold">Aspetto</div><div className="text-[12.5px] text-muted">Chiaro, scuro o come il sistema</div></div>
          <Segmented value={s.theme} onChange={(v) => setState((x) => ({ ...x, theme: v }))} options={[{ v: 'light', label: <Sun size={16} /> }, { v: 'system', label: 'Auto' }, { v: 'dark', label: <Moon size={16} /> }]} />
        </div>
      </Card>
      {!isFramed() && <InstallCard />}
      <SectionTitle className="mt-6">Dati</SectionTitle>
      <Card className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-[14px] font-medium">
          <span className={cx('h-2.5 w-2.5 rounded-full', sync === 'synced' ? 'bg-ok' : sync === 'connecting' ? 'bg-warn' : sync === 'error' ? 'bg-bad' : 'bg-muted/50')} />
          {sync === 'synced' ? 'Sincronizzati con il tuo account' : sync === 'connecting' ? 'Connessione in corso…' : sync === 'error' ? 'Sincronizzazione non riuscita: i dati restano su questo dispositivo' : 'Salvati solo su questo dispositivo'}
        </div>
        <p className="text-[13.5px] text-muted">{sync === 'synced' ? 'Aprendo CRAM da iPhone, iPad o computer con lo stesso account ritrovi progressi, sessioni e salvati.' : 'Puoi esportare un backup e importarlo su un altro dispositivo.'}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Btn variant="secondary" icon={<Download size={16} />} onClick={download}>Esporta progressi</Btn>
          <Btn variant="secondary" icon={<Upload size={16} />} onClick={() => fileRef.current?.click()}>Importa progressi</Btn>
        </div>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return
          const ok = importData(await f.text()); setMsg(ok ? 'Progressi importati.' : 'File non valido: usa un file esportato da CRAM.'); e.target.value = ''
        }} />
        <details className="rounded-xl border border-line p-3 text-[13.5px]">
          <summary className="cursor-pointer font-semibold">Importa incollando un backup</summary>
          <textarea value={paste} onChange={(e) => setPaste(e.target.value)} rows={4} placeholder="Incolla qui il testo del backup" className="mt-2 w-full rounded-lg border border-line bg-bg p-2 text-[16px] outline-none focus:border-primary" />
          <Btn size="sm" variant="soft" disabled={!paste.trim()} onClick={() => { const ok = importData(paste); setMsg(ok ? 'Progressi importati.' : 'Testo non valido.'); if (ok) setPaste('') }}>Importa</Btn>
        </details>
        {msg && <div className="text-sm text-primary">{msg}</div>}
        <Btn variant="ghost" className="w-full !text-bad" icon={<Trash2 size={16} />} onClick={async () => { if (await ask('Cancellare tutti i progressi, le sessioni e i salvati? L’operazione non è reversibile.', 'Azzera', true)) { resetAll(); setMsg('Dati azzerati.') } }}>Azzera tutti i dati</Btn>
      </Card>
      <SectionTitle className="mt-6">Informazioni</SectionTitle>
      <Card className="p-4 text-[13.5px] leading-relaxed text-muted">
        CRAM copre il programma ufficiale del semestre filtro: Fisica (7 unità, {TOPICS.filter((t) => t.subject === 'fis').length} argomenti) e Chimica e Propedeutica Biochimica (7 unità, {TOPICS.filter((t) => t.subject === 'chim').length} argomenti), con {FORMULAS.length} formule e {TOPICS.reduce((a, t) => a + t.questions.length, 0)} domande. Gli esercizi numerici sono generati con dati sempre nuovi. Funziona anche senza connessione: i contenuti sono tutti nella pagina.
      </Card>
    </div>
  )
}

function InstallCard() {
  const inst = useInstall()
  return (
    <>
      <SectionTitle className="mt-6">App</SectionTitle>
      <Card className="space-y-3 p-4">
        {inst.installed ? <div className="text-[14.5px] font-medium text-ok">CRAM è installata su questo dispositivo e funziona anche offline.</div> : (
          <>
            <div className="text-[14.5px] font-semibold">Installa CRAM come app</div>
            {inst.canPrompt ? <Btn className="w-full" icon={<Download size={16} />} onClick={() => inst.prompt()}>Installa</Btn> : isIOS() ? (
              <ol className="list-decimal space-y-1 pl-5 text-[14px] text-muted"><li>Apri questa pagina in Safari</li><li>Tocca il pulsante Condividi</li><li>Scegli “Aggiungi alla schermata Home”</li></ol>
            ) : <p className="text-[14px] text-muted">Dal menu del browser scegli “Installa app” o “Aggiungi a schermata Home”. Dopo il primo avvio funziona anche senza connessione.</p>}
          </>
        )}
      </Card>
    </>
  )
}

export function Onboarding() {
  const [name, setName] = useState('')
  const done = () => setState((s) => ({ ...s, name: name.trim(), onboarded: true }))
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0b1020]/40 backdrop-blur-[2px] md:items-center">
      <div className="anim-in w-full rounded-t-3xl bg-surface p-6 pb-[calc(24px+var(--sab))] md:max-w-md md:rounded-3xl">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white"><Sigma size={22} /></div>
        <h2 className="text-[24px] font-bold tracking-tight">Benvenuto in CRAM</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">Scegli un argomento di Fisica o Chimica del semestre filtro: CRAM capisce cosa ti manca con poche domande e ti porta a saper risolvere gli esercizi, in 15–60 minuti.</p>
        <form onSubmit={(e) => { e.preventDefault(); done() }}>
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={30} placeholder="Come ti chiami? (facoltativo)" className="mt-5 h-12 w-full rounded-xl border border-line bg-bg px-4 text-[16px] outline-none focus:border-primary" />
          <Btn type="submit" size="lg" className="mt-3 w-full">Iniziamo</Btn>
        </form>
      </div>
    </div>
  )
}

export function NotFound() { return <Empty icon={<Search size={20} />} title="Pagina non trovata" text="Torna alla home per continuare." action={<Btn onClick={() => go('/')}>Home</Btn>} /> }
void useMemo; void statusOf

