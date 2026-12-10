import { useEffect } from 'react'
import { AlertCircle, ArrowRight, BarChart3, BookOpen, CheckCircle2, ChevronRight, Clock, Flag, History, Play, Sigma, Target, Timer, TrendingDown, TrendingUp, Zap } from 'lucide-react'
import { Card, Ring, SUBJ_TONE, SubjIcon, StatusBadge, cx, go } from '../components/ui'
import { SUBJECTS, SUBJECT_LIST, TOPIC, unitsOf } from '../data'
import { MODE_INFO, Mode, gaps, logMastery, prog, recommended, statusOf, subjectStats, useStore, weeklyDelta } from '../lib/store'
import { PHASES, fmtMin } from '../lib/engine'
import { FastActions } from './Fast'
import { startSession } from './Program'
import type { Subject } from '../data/types'

function HeroArt() {
  return (
    <svg viewBox="0 0 240 240" className="pointer-events-none absolute -right-24 -top-4 h-[220px] w-[220px] opacity-60 sm:-right-6 sm:opacity-90 md:h-[300px] md:w-[300px]" aria-hidden>
      <defs>
        <radialGradient id="ha-core" cx="35%" cy="30%" r="75%"><stop stopColor="#9cc0ff" /><stop offset=".55" stopColor="#4f7bff" /><stop offset="1" stopColor="#2a43c4" /></radialGradient>
        <radialGradient id="ha-e1" cx="35%" cy="30%"><stop stopColor="#c9b8ff" /><stop offset="1" stopColor="#7c5ce0" /></radialGradient>
        <radialGradient id="ha-e2" cx="35%" cy="30%"><stop stopColor="#a8c4ff" /><stop offset="1" stopColor="#4169e1" /></radialGradient>
        <linearGradient id="ha-orb" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4f7bff" stopOpacity=".85" /><stop offset="1" stopColor="#7c5ce0" stopOpacity=".55" /></linearGradient>
      </defs>
      <circle cx="140" cy="100" r="110" fill="rgb(var(--tint))" opacity=".7" />
      <g className="spin-slow" style={{ transformOrigin: '130px 120px' }}>
        <ellipse cx="130" cy="120" rx="96" ry="34" fill="none" stroke="url(#ha-orb)" strokeWidth="2.5" transform="rotate(-30 130 120)" />
        <ellipse cx="130" cy="120" rx="96" ry="34" fill="none" stroke="url(#ha-orb)" strokeWidth="2.5" transform="rotate(35 130 120)" />
        <ellipse cx="130" cy="120" rx="96" ry="34" fill="none" stroke="url(#ha-orb)" strokeWidth="2" opacity=".6" transform="rotate(90 130 120)" />
        <circle cx="60" cy="72" r="9" fill="url(#ha-e2)" />
        <circle cx="96" cy="196" r="12" fill="url(#ha-e1)" />
      </g>
      <circle cx="130" cy="120" r="34" fill="url(#ha-core)" />
      <ellipse cx="119" cy="106" rx="11" ry="7" fill="#fff" opacity=".35" />
    </svg>
  )
}

function FlaskArt() {
  return (
    <svg viewBox="0 0 120 120" className="h-[92px] w-[92px] shrink-0" aria-hidden>
      <defs>
        <linearGradient id="fa-liq" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6f97ff" /><stop offset="1" stopColor="#2f4fd0" /></linearGradient>
        <linearGradient id="fa-gl" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff" stopOpacity=".95" /><stop offset="1" stopColor="#dfe7ff" stopOpacity=".8" /></linearGradient>
      </defs>
      <circle cx="60" cy="64" r="48" fill="rgb(var(--primary) / .08)" />
      <path d="M48 18h24v6h-3v22l22 40a10 10 0 0 1-9 15H38a10 10 0 0 1-9-15l22-40V24h-3z" fill="url(#fa-gl)" stroke="rgb(var(--primary) / .35)" strokeWidth="2" />
      <path d="M37 72h46l8 14a10 10 0 0 1-9 15H38a10 10 0 0 1-9-15z" fill="url(#fa-liq)" />
      <circle cx="52" cy="84" r="3.2" fill="#fff" opacity=".6" /><circle cx="66" cy="90" r="2.2" fill="#fff" opacity=".5" />
      <circle cx="82" cy="30" r="5" fill="rgb(var(--primary) / .35)" /><circle cx="92" cy="16" r="3" fill="rgb(var(--primary) / .25)" />
    </svg>
  )
}

const pillTone = (score: number) => (score >= 80 ? 'bg-ok/10 text-ok' : score >= 50 ? 'bg-warn/15 text-[rgb(var(--warn))]' : 'bg-bad/10 text-bad')

export default function Home() {
  const s = useStore((x) => x)
  useEffect(() => { logMastery() }, [s.progress])
  const rec = recommended(s)
  const g = gaps(s)
  const stats = Object.fromEntries(SUBJECT_LIST.map((k) => [k, subjectStats(s, k)])) as Record<Subject, ReturnType<typeof subjectStats>>
  const acquired = SUBJECT_LIST.reduce((a, k) => a + stats[k].acq, 0)
  const toConsolidate = SUBJECT_LIST.reduce((a, k) => a + stats[k].cons, 0)
  const last = s.history[0]
  const canResume = !!(s.active || last || rec)
  const resume = () => {
    if (s.active) return go('/sessione')
    if (last) return go(`/t/${last.topicId}`)
    if (rec) go(`/t/${rec.topicId}`)
  }
  const recP = rec ? prog(s, rec.topicId) : null
  const recMode: Mode = !recP ? 'standard' : recP.status === 'acquired' ? 'rapida' : recP.mastery < 40 && recP.sessions > 0 ? 'completa' : 'standard'

  return (
    <div className="space-y-7">
      {/* HERO */}
      <section className="hero-bg relative -mx-4 -mt-5 overflow-hidden px-4 pb-2 pt-6 md:mx-0 md:mt-0 md:rounded-[28px] md:border md:border-line md:bg-surface md:px-10 md:py-10">
        <HeroArt />
        <div className="relative max-w-[30rem]">
          <h1 className="text-[36px] font-extrabold leading-[1.04] tracking-[-0.03em] md:text-[48px]">
            Preparati meglio.<br /><span className="text-grad">In meno tempo.</span>
          </h1>
          <p className="mt-3 max-w-[16rem] text-[16.5px] sm:max-w-[20rem] leading-snug text-muted md:max-w-md md:text-[18px]">Individua le tue lacune e trasformale in competenze.</p>
          <div className="mt-6 flex max-w-[22rem] flex-col gap-3">
            <button onClick={() => go('/colma')} className="btn-grad flex h-[58px] items-center justify-center gap-2.5 rounded-full px-6 text-[17px] font-semibold text-white transition active:scale-[.98]">
              <Zap size={21} fill="currentColor" />Colma una lacuna<ChevronRight size={20} className="opacity-80" />
            </button>
            {canResume && (
              <button onClick={resume} className="flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-line bg-surface/80 px-6 text-[15.5px] font-semibold text-ink backdrop-blur transition hover:border-primary/40 active:scale-[.98]">
                {s.active ? <Play size={18} className="text-primary" /> : <History size={19} />}Riprendi da dove eri rimasto<ChevronRight size={18} className="text-muted" />
              </button>
            )}
          </div>
          {s.active && TOPIC[s.active.topicId] && (
            <div className="mt-3 flex items-center gap-2 text-[13px] text-muted">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              In corso: <b className="truncate text-ink">{TOPIC[s.active.topicId].title}</b> · {PHASES[s.active.phase]}
            </div>
          )}
        </div>
      </section>

      {/* MATERIE */}
      <section>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {SUBJECT_LIST.map((k) => <SubjectCard key={k} k={k} st={stats[k]} delta={weeklyDelta(s, k)} />)}
        </div>
      </section>

      {/* APPRENDIMENTO */}
      <Card className="!rounded-[22px] p-5 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-[17px] font-bold"><BarChart3 size={22} className="text-primary" strokeWidth={2.6} />Il tuo apprendimento</div>
          <button onClick={() => go('/progressi')} className="flex items-center gap-0.5 text-[14px] font-semibold text-primary">Vedi dettagli<ChevronRight size={16} /></button>
        </div>
        <div className="grid grid-cols-3 divide-x divide-line">
          <MiniStat icon={<CheckCircle2 size={30} className="text-white" fill="rgb(var(--ok))" />} value={acquired} label="Argomenti acquisiti" onClick={() => go('/progressi')} />
          <MiniStat icon={<AlertCircle size={30} className="text-white" fill="rgb(var(--warn))" />} value={toConsolidate || g.length} label={toConsolidate ? 'Da consolidare' : 'Lacune aperte'} onClick={() => go('/lacune')} />
          <MiniStat icon={<Clock size={28} className="text-ink" strokeWidth={2.2} />} value={fmtHours(s.studyMs)} label="Tempo di studio" />
        </div>
      </Card>

      {/* PERCORSO CONSIGLIATO */}
      {rec && TOPIC[rec.topicId] && (
        <section className="relative overflow-hidden rounded-[22px] border border-primary/15 bg-gradient-to-br from-tint via-tint/70 to-violet/10 p-4 shadow-soft md:p-5">
          <div className="flex items-center gap-3 md:gap-5">
            <FlaskArt />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-primary"><Target size={17} strokeWidth={2.6} />Percorso consigliato</div>
              <div className="mt-1 text-[18px] font-bold leading-tight tracking-tight md:text-[20px]">{TOPIC[rec.topicId].title}</div>
              <div className="mt-1 text-[13px] text-muted">{recP && recP.mastery > 0 ? `Hai il ${recP.mastery}% di padronanza su questo argomento` : rec.why}</div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-muted"><Clock size={14} />{MODE_INFO[recMode].min} min · {SUBJECTS[TOPIC[rec.topicId].subject].name}</div>
            </div>
            <button onClick={() => startSession(rec.topicId, recMode)} className="hidden h-12 shrink-0 items-center gap-2 rounded-full bg-navy px-5 text-[15px] font-semibold text-white transition active:scale-[.97] dark:text-[rgb(13_17_26)] sm:flex">Inizia<ArrowRight size={18} /></button>
          </div>
          <button onClick={() => startSession(rec.topicId, recMode)} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy text-[15px] font-semibold text-white transition active:scale-[.98] dark:text-[rgb(13_17_26)] sm:hidden">Inizia<ArrowRight size={18} /></button>
        </section>
      )}

      {/* RIPASSO VELOCE */}
      <section>
        <SecHead icon={<Zap size={20} className="text-primary" />} title="Ripasso veloce" />
        <FastActions />
      </section>

      {/* ULTIME SESSIONI */}
      <section>
        <SecHead icon={<History size={21} />} title="Ultime sessioni" action={s.history.length > 0 ? { label: 'Vedi tutte', to: '/progressi' } : undefined} />
        {s.history.length === 0 ? (
          <Card className="p-5 text-[14.5px] text-muted">Nessuna sessione ancora. Tocca <b className="text-ink">Colma una lacuna</b>: bastano 15 minuti.</Card>
        ) : (
          <div className="space-y-2.5">
            {s.history.slice(0, 3).map((h) => TOPIC[h.topicId] && (
              <Card key={h.id} as="button" onClick={() => go(`/t/${h.topicId}`)} className="flex items-center gap-3.5 !rounded-[20px] p-3.5">
                <div className={cx('flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl', SUBJ_TONE[TOPIC[h.topicId].subject].bg, SUBJ_TONE[TOPIC[h.topicId].subject].fg)}><SubjIcon s={TOPIC[h.topicId].subject} size={24} /></div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15.5px] font-semibold">{TOPIC[h.topicId].title}</div>
                  <div className="text-[13px] text-muted">{MODE_INFO[h.mode].label} · {new Date(h.start).toLocaleDateString('it-IT')}</div>
                </div>
                <span className={cx('flex items-center gap-1 rounded-full px-2.5 py-1 text-[13.5px] font-bold tabular-nums', pillTone(h.score))}>{h.score >= 80 && <CheckCircle2 size={15} />}{h.score}%</span>
                <ChevronRight size={18} className="text-muted" />
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* LACUNE */}
      {g.length > 0 && (
        <section>
          <SecHead icon={<Target size={20} className="text-[rgb(var(--warn))]" />} title="Lacune prioritarie" action={{ label: 'Tutte', to: '/lacune' }} />
          <div className="space-y-2.5">
            {g.slice(0, 3).map((x) => (
              <Card key={x.topicId} as="button" onClick={() => go(`/t/${x.topicId}`)} className="flex items-center gap-3 !rounded-[20px] p-4">
                <SubjIcon s={TOPIC[x.topicId].subject} size={20} className={SUBJ_TONE[TOPIC[x.topicId].subject].fg} />
                <div className="min-w-0 flex-1"><div className="truncate font-semibold">{TOPIC[x.topicId].title}</div><div className="truncate text-[12.5px] text-muted">{x.reasons.join(' · ')}</div></div>
                <StatusBadge status={statusOf(s, x.topicId)} />
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* STRUMENTI */}
      <section>
        <SecHead icon={<Sigma size={20} />} title="Strumenti" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Tool icon={<Flag size={20} />} t="Prova d’esame" d="31 domande · 50 min" to="/esame" />
          <Tool icon={<Sigma size={20} />} t="Formulario" d="Tutte le formule" to="/formulario" />
          <Tool icon={<Timer size={20} />} t="Simulazione" d="Mini-test misti" to="/simulazione" />
          <Tool icon={<BookOpen size={20} />} t="Programma" d="Syllabus completo" to="/programma" />
        </div>
      </section>
    </div>
  )
}

function fmtHours(ms: number) {
  if (ms < 3600e3) return fmtMin(ms)
  return `${(ms / 3600e3).toFixed(1).replace('.', ',')} h`
}

function SubjectCard({ k, st, delta }: { k: Subject; st: ReturnType<typeof subjectStats>; delta: number }) {
  const tone = SUBJ_TONE[k]
  const units = unitsOf(k).length
  return (
    <button onClick={() => go(`/programma/${k}`)} className="relative w-[60%] min-w-[210px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-line bg-surface p-4 text-left shadow-soft transition active:scale-[.98] md:w-auto">
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[58px] w-full" aria-hidden><path d="M0 40 C 50 10, 120 70, 200 18 L200 80 L0 80Z" fill={tone.wave} /></svg>
      <div className="relative flex items-start justify-between">
        <div className={cx('flex h-12 w-12 items-center justify-center rounded-2xl', tone.bg, tone.fg)}><SubjIcon s={k} size={26} /></div>
        <Ring value={st.mastery} size={58} stroke={5.5} color={tone.ring} />
      </div>
      <div className="relative mt-3 text-[19px] font-bold tracking-tight">{SUBJECTS[k].name}</div>
      <div className="relative text-[13px] text-muted">{units} unità didattiche</div>
      <div className="relative mt-4 flex items-center justify-between">
        <span className={cx('flex items-center gap-1 whitespace-nowrap text-[12px] font-medium', delta < 0 ? 'text-bad' : tone.fg)}>
          {delta < 0 ? <TrendingDown size={15} /> : <TrendingUp size={15} />}<span className="text-ink">{delta > 0 ? '+' : ''}{delta}% questa settimana</span>
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface shadow-card"><ArrowRight size={16} /></span>
      </div>
    </button>
  )
}

function MiniStat({ icon, value, label, onClick }: { icon: React.ReactNode; value: React.ReactNode; label: string; onClick?: () => void }) {
  const C = (onClick ? 'button' : 'div') as any
  return (
    <C onClick={onClick} className="flex flex-col gap-1.5 px-2 text-left first:pl-0 last:pr-0 sm:flex-row sm:items-center sm:gap-3 sm:px-4">
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0"><span className="block text-[24px] font-bold leading-none tracking-tight tabular-nums">{value}</span><span className="mt-1 block text-[12.5px] leading-tight text-muted">{label}</span></span>
    </C>
  )
}

function SecHead({ icon, title, action }: { icon: React.ReactNode; title: string; action?: { label: string; to: string } }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="flex items-center gap-2.5 text-[19px] font-bold tracking-tight">{icon}{title}</h2>
      {action && <button onClick={() => go(action.to)} className="flex items-center gap-0.5 text-[14px] font-semibold text-primary">{action.label}<ChevronRight size={16} /></button>}
    </div>
  )
}

function Tool({ icon, t, d, to }: { icon: React.ReactNode; t: string; d: string; to: string }) {
  return <Card as="button" onClick={() => go(to)} className="!rounded-[20px] p-4 shadow-soft"><div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-primary">{icon}</div><div className="font-semibold">{t}</div><div className="text-[12.5px] text-muted">{d}</div></Card>
}
