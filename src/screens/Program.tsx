import { useMemo, useState } from 'react'
import { ArrowLeft, ChevronDown, ChevronRight, Clock, Play, Search, Zap } from 'lucide-react'
import { Bar, Card, PageTitle, Pill, Segmented, StatusBadge, ask, cx, go } from '../components/ui'
import { SUBJECTS, TOPIC, UNITS, unitsOf } from '../data'
import type { Subject, TopicRef } from '../data/types'
import { MODE_INFO, Mode, Status, getState, prog, statusOf, useStore } from '../lib/store'
import { buildSession, saveActive } from '../lib/engine'

const normTxt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export async function startSession(topicId: string, mode: Mode) {
  const a = getState().active
  if (a && a.topicId !== topicId && !a.finalDone && !(await ask(`Hai una sessione in corso su “${TOPIC[a.topicId]?.title ?? 'un altro argomento'}”. Vuoi abbandonarla e iniziarne una nuova?`, 'Inizia nuova'))) return
  saveActive(buildSession(topicId, mode))
  go('/sessione')
}

export default function Program({ subject }: { subject?: string }) {
  const [subj, setSubj] = useState<Subject>(subject === 'chim' ? 'chim' : 'fis')
  const [filter, setFilter] = useState<'all' | Status>('all')
  const [text, setText] = useState('')
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const s = useStore((x) => x)
  const units = unitsOf(subj)
  const nt = normTxt(text)
  const match = (t: TopicRef | (typeof units)[0]['topics'][0]) => !nt || normTxt(t.title).includes(nt) || t.syl.some((x) => normTxt(x).includes(nt))
  return (
    <div>
      <PageTitle title="Programma" sub="Syllabus ufficiale del semestre filtro, unità per unità." />
      <div className="sticky top-[calc(56px+var(--sat))] z-20 -mx-4 mb-4 space-y-3 bg-bg/90 px-4 pb-3 pt-1 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0">
        <Segmented value={subj} onChange={(v) => { setSubj(v); try { window.history.replaceState(null, '', `#programma-${v}`) } catch { /* */ } }} className="w-full md:w-auto" options={[{ v: 'fis', label: 'Fisica' }, { v: 'chim', label: 'Chimica' }]} />
        <div className="flex flex-col gap-2 md:flex-row">
          <div className="flex h-11 w-full shrink-0 items-center gap-2 rounded-xl border border-line bg-surface px-3 md:w-auto md:flex-1">
            <Search size={17} className="text-muted" />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Cerca un argomento (es. Stevino, tamponi)" className="h-full flex-1 bg-transparent text-[16px] outline-none" />
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {([['all', 'Tutti'], ['todo', 'Da studiare'], ['consolidate', 'Da consolidare'], ['acquired', 'Acquisiti']] as const).map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} className={cx('h-11 shrink-0 rounded-xl border px-3 text-sm font-semibold transition', filter === k ? 'border-primary bg-tint text-primary' : 'border-line bg-surface text-muted')}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {units.map((u) => {
          const topics = u.topics.filter((t) => match(t) && (filter === 'all' || statusOf(s, t.id) === filter))
          if (!topics.length) return null
          const isOpen = open[u.id] ?? (!!nt || filter !== 'all' || units.indexOf(u) < 1)
          const acq = u.topics.filter((t) => statusOf(s, t.id) === 'acquired').length
          const mast = Math.round(u.topics.reduce((a, t) => a + prog(s, t.id).mastery, 0) / u.topics.length)
          return (
            <Card key={u.id} className="overflow-hidden">
              <button onClick={() => setOpen({ ...open, [u.id]: !isOpen })} className="flex w-full items-center gap-4 p-4 text-left md:p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-[17px] font-bold text-primary">{u.n}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-semibold uppercase tracking-wide text-muted">Unità {u.n}</div>
                  <div className="text-[16px] font-semibold leading-snug">{u.title}</div>
                  <div className="mt-2 flex items-center gap-3"><Bar value={mast} tone="auto" className="max-w-[160px]" /><span className="whitespace-nowrap text-[12px] text-muted">{acq}/{u.topics.length} acquisiti</span></div>
                </div>
                <ChevronDown size={20} className={cx('text-muted transition', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <div className="border-t border-line">
                  {topics.map((t) => <TopicRow key={t.id} id={t.id} />)}
                </div>
              )}
            </Card>
          )
        })}
        {units.every((u) => !u.topics.some((t) => match(t) && (filter === 'all' || statusOf(s, t.id) === filter))) && (
          <div className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">Nessun argomento corrisponde ai filtri.</div>
        )}
      </div>
    </div>
  )
}

function TopicRow({ id }: { id: string }) {
  const t = TOPIC[id]
  const st = useStore((s) => statusOf(s, id))
  const m = useStore((s) => prog(s, id).mastery)
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 last:border-0 md:px-5">
      <button onClick={() => go(`/t/${id}`)} className="min-w-0 flex-1 text-left">
        <div className="flex flex-wrap items-center gap-2"><span className="font-medium leading-snug">{t.title}</span><StatusBadge status={st} /></div>
        <div className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{t.syl.join(' · ')}</div>
        {m > 0 && <div className="mt-2 flex items-center gap-2"><Bar value={m} tone="auto" className="max-w-[120px]" /><span className="text-[11px] tabular-nums text-muted">{m}%</span></div>}
      </button>
      <button aria-label="Inizia sessione rapida" title="Sessione rapida (15 min)" onClick={() => startSession(id, 'rapida')} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint text-primary transition active:scale-95"><Play size={17} fill="currentColor" /></button>
    </div>
  )
}

// ── “Colma una lacuna”: materia → unità → argomento → modalità ──
export function Pick() {
  const [subj, setSubj] = useState<Subject | null>(null)
  const [unit, setUnit] = useState<string | null>(null)
  const [topic, setTopic] = useState<string | null>(null)
  const s = useStore((x) => x)
  const step = topic ? 3 : unit ? 2 : subj ? 1 : 0
  const back = () => (topic ? setTopic(null) : unit ? setUnit(null) : subj ? setSubj(null) : go('/'))
  const u = UNITS.find((x) => x.id === unit)
  const titles = ['Quale materia?', 'Quale unità didattica?', 'Quale argomento?', 'Quanto tempo hai?']
  const suggestedMode: Mode = useMemo(() => {
    if (!topic) return 'standard'
    const p = prog(s, topic)
    return p.status === 'acquired' ? 'rapida' : p.sessions === 0 && p.diagScore === undefined ? 'standard' : p.mastery < 40 ? 'completa' : 'standard'
  }, [topic, s])
  return (
    <div className="mx-auto max-w-2xl">
      <button onClick={back} className="mb-4 flex items-center gap-1 text-sm font-semibold text-primary"><ArrowLeft size={16} />Indietro</button>
      <div className="mb-1 flex gap-1.5">{[0, 1, 2, 3].map((i) => <div key={i} className={cx('h-1 flex-1 rounded-full', i <= step ? 'bg-primary' : 'bg-line')} />)}</div>
      <div className="mb-5 mt-4">
        <div className="text-[13px] font-semibold uppercase tracking-wide text-muted">Colma una lacuna · {step + 1}/4</div>
        <h1 className="text-[26px] font-bold tracking-tight">{titles[step]}</h1>
      </div>
      {step === 0 && (
        <div className="grid gap-3">
          {(['fis', 'chim'] as Subject[]).map((k) => (
            <Card key={k} as="button" onClick={() => setSubj(k)} className="flex items-center gap-4 p-5">
              <div className="flex-1"><div className="text-[19px] font-bold">{SUBJECTS[k].name}</div><div className="text-sm text-muted">{SUBJECTS[k].full} · 7 unità</div></div><ChevronRight className="text-muted" />
            </Card>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="grid gap-2">
          {unitsOf(subj!).map((x) => (
            <Card key={x.id} as="button" onClick={() => setUnit(x.id)} className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint font-bold text-primary">{x.n}</div>
              <div className="min-w-0 flex-1"><div className="font-semibold leading-snug">{x.title}</div><div className="text-[12.5px] text-muted">{x.topics.length} argomenti · {x.topics.filter((t) => statusOf(s, t.id) === 'acquired').length} acquisiti</div></div>
              <ChevronRight size={18} className="text-muted" />
            </Card>
          ))}
        </div>
      )}
      {step === 2 && u && (
        <div className="grid gap-2">
          {u.topics.map((t) => (
            <Card key={t.id} as="button" onClick={() => setTopic(t.id)} className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2 font-semibold">{t.title}<StatusBadge status={statusOf(s, t.id)} /></div><div className="mt-1 line-clamp-2 text-[12.5px] text-muted">{t.syl.join(' · ')}</div></div>
              <ChevronRight size={18} className="text-muted" />
            </Card>
          ))}
        </div>
      )}
      {step === 3 && topic && (
        <div>
          <Card className="mb-4 p-4"><div className="text-[12.5px] text-muted">{SUBJECTS[TOPIC[topic].subject].name} · Unità {TOPIC[topic].unitN}</div><div className="text-[17px] font-semibold">{TOPIC[topic].title}</div></Card>
          <ModePicker topicId={topic} suggested={suggestedMode} />
        </div>
      )}
    </div>
  )
}

export function ModePicker({ topicId, suggested }: { topicId: string; suggested?: Mode }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {(['rapida', 'standard', 'completa'] as Mode[]).map((m) => (
        <Card key={m} as="button" onClick={() => startSession(topicId, m)} className={cx('flex flex-col p-4', suggested === m && 'border-primary ring-1 ring-primary/30')}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[17px] font-bold">{m === 'rapida' && <Zap size={17} className="text-warn" />}{MODE_INFO[m].label}</div>
            <Pill tone="muted"><Clock size={11} />{MODE_INFO[m].min} min</Pill>
          </div>
          <p className="mt-2 flex-1 text-[13.5px] leading-snug text-muted">{MODE_INFO[m].desc}</p>
          {suggested === m && <div className="mt-2 text-[12px] font-semibold text-primary">Consigliata per te</div>}
          <span className={cx('mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold', suggested === m ? 'bg-primary text-white' : 'bg-tint text-primary')}><Play size={14} fill="currentColor" />Inizia</span>
        </Card>
      ))}
    </div>
  )
}
