import { ArrowRight, Atom, BookOpen, Clock, FlaskConical, Play, RotateCcw, Sigma, Star, Target, Timer, TrendingUp } from 'lucide-react'
import { Bar, Btn, Card, Pill, Ring, SectionTitle, StatusBadge, go } from '../components/ui'
import { SUBJECTS, TOPIC } from '../data'
import { LEVEL_LABEL, MODE_INFO, gaps, recommended, statusOf, subjectStats, useStore } from '../lib/store'
import { PHASES, fmtMin } from '../lib/engine'
import { FastActions } from './Fast'
import type { Subject } from '../data/types'

function greeting() { const h = new Date().getHours(); return h < 5 ? 'Buonanotte' : h < 13 ? 'Buongiorno' : h < 18 ? 'Buon pomeriggio' : 'Buonasera' }

export default function Home() {
  const s = useStore((x) => x)
  const rec = recommended(s)
  const g = gaps(s)
  const fis = subjectStats(s, 'fis'); const chim = subjectStats(s, 'chim')
  const acquired = fis.acq + chim.acq
  const last = s.history[0]
  const resume = () => {
    if (s.active) return go('/sessione')
    if (last) return go(`/t/${last.topicId}`)
    if (rec) go(`/t/${rec.topicId}`)
  }
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[15px] font-medium text-muted">{greeting()}{s.name ? `, ${s.name}` : ''}</p>
        <div className="mt-3 overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card md:p-8">
          <h1 className="text-[30px] font-bold leading-[1.1] tracking-tight md:text-[40px]">Preparati meglio.<br /><span className="text-primary">In meno tempo.</span></h1>
          <p className="mt-3 max-w-md text-[16px] text-muted">Individua le tue lacune e trasformale in competenze.</p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Btn size="lg" onClick={() => go('/colma')} icon={<Target size={20} />} className="sm:min-w-[220px]">Colma una lacuna</Btn>
            {(s.active || last || rec) && (
              <Btn size="lg" variant="secondary" onClick={resume} icon={s.active ? <Play size={18} /> : <RotateCcw size={18} />}>
                {s.active ? 'Riprendi da dove eri rimasto' : 'Riprendi da dove eri rimasto'}
              </Btn>
            )}
          </div>
          {s.active && TOPIC[s.active.topicId] && (
            <div className="mt-4 flex items-center gap-2 text-sm text-muted">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              Sessione in corso: <b className="text-ink">{TOPIC[s.active.topicId].title}</b> · {PHASES[s.active.phase]}
            </div>
          )}
        </div>
      </div>

      <section>
        <SectionTitle>Veloce · trova e chiudi le lacune</SectionTitle>
        <FastActions />
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        {(['fis', 'chim'] as Subject[]).map((k) => {
          const st = k === 'fis' ? fis : chim
          const Icon = k === 'fis' ? Atom : FlaskConical
          return (
            <Card key={k} as="button" onClick={() => go(`/programma/${k}`)} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tint text-primary"><Icon size={22} /></div>
                <Ring value={st.mastery} size={52} />
              </div>
              <div className="mt-4 text-[20px] font-bold tracking-tight">{SUBJECTS[k].name.toUpperCase()}</div>
              <div className="text-[13.5px] text-muted">{k === 'chim' ? 'Chimica e Propedeutica Biochimica · ' : ''}7 unità didattiche · {st.total} argomenti</div>
              <Bar value={(st.acq / st.total) * 100} tone="ok" className="mt-4" />
              <div className="mt-2 flex gap-3 text-[12.5px] text-muted"><span><b className="text-ok">{st.acq}</b> acquisiti</span><span><b className="text-[rgb(var(--warn))]">{st.cons}</b> da consolidare</span></div>
            </Card>
          )
        })}
      </div>

      {rec && (
        <section>
          <SectionTitle>Percorso consigliato</SectionTitle>
          <Card as="button" onClick={() => go(`/t/${rec.topicId}`)} className="flex items-center gap-4 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white"><TrendingUp size={20} /></div>
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] font-medium text-muted">{rec.why}</div>
              <div className="truncate text-[16px] font-semibold">{TOPIC[rec.topicId].title}</div>
              <div className="text-[12.5px] text-muted">{SUBJECTS[TOPIC[rec.topicId].subject].name} · Unità {TOPIC[rec.topicId].unitN}</div>
            </div>
            <ArrowRight size={18} className="text-muted" />
          </Card>
        </section>
      )}

      <section>
        <SectionTitle action={<button onClick={() => go('/progressi')} className="text-sm font-semibold text-primary">Dettagli</button>}>Il mio apprendimento</SectionTitle>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Argomenti acquisiti" value={acquired} icon={<StatusDot c="bg-ok" />} />
          <Stat label="Da recuperare" value={g.length} icon={<StatusDot c="bg-warn" />} onClick={() => go('/lacune')} />
          <Stat label="Tempo di studio" value={fmtMin(s.studyMs)} icon={<Clock size={15} className="text-muted" />} />
          <Stat label="Formule salvate" value={s.favF.length} icon={<Star size={15} className="text-warn" />} onClick={() => go('/salvati')} />
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Card className="p-4">
            <div className="mb-3 text-sm font-semibold">Padronanza per materia</div>
            {(['fis', 'chim'] as Subject[]).map((k) => { const st = k === 'fis' ? fis : chim; return (
              <div key={k} className="mb-3 last:mb-0"><div className="mb-1 flex justify-between text-[13.5px]"><span>{SUBJECTS[k].name}</span><b className="tabular-nums">{st.mastery}%</b></div><Bar value={st.mastery} tone="auto" /></div>
            ) })}
          </Card>
          <Card className="p-4">
            <div className="mb-2 text-sm font-semibold">Ultime sessioni</div>
            {s.history.length === 0 && <div className="py-3 text-sm text-muted">Nessuna sessione ancora. Inizia con “Colma una lacuna”: bastano 15 minuti.</div>}
            {s.history.slice(0, 3).map((h) => TOPIC[h.topicId] && (
              <button key={h.id} onClick={() => go(`/t/${h.topicId}`)} className="flex w-full items-center gap-3 border-b border-line py-2 text-left last:border-0">
                <div className="min-w-0 flex-1"><div className="truncate text-[14.5px] font-medium">{TOPIC[h.topicId].title}</div><div className="text-[12px] text-muted">{MODE_INFO[h.mode].label} · {fmtMin(h.ms)} · {new Date(h.start).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}</div></div>
                <Pill tone={h.level === 'acq' ? 'ok' : h.level === 'via' ? 'warn' : 'bad'}>{LEVEL_LABEL[h.level]}</Pill>
              </button>
            ))}
          </Card>
        </div>
      </section>

      {g.length > 0 && (
        <section>
          <SectionTitle action={<button onClick={() => go('/lacune')} className="text-sm font-semibold text-primary">Tutte</button>}>Le mie lacune prioritarie</SectionTitle>
          <div className="grid gap-2">
            {g.slice(0, 3).map((x) => (
              <Card key={x.topicId} as="button" onClick={() => go(`/t/${x.topicId}`)} className="flex items-center gap-3 p-4">
                <div className="min-w-0 flex-1"><div className="truncate font-medium">{TOPIC[x.topicId].title}</div><div className="truncate text-[12.5px] text-muted">{x.reasons.join(' · ')}</div></div>
                <StatusBadge status={statusOf(s, x.topicId)} />
              </Card>
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionTitle>Strumenti</SectionTitle>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Tool icon={<Sigma size={20} />} t="Formulario" d="Tutte le formule" to="/formulario" />
          <Tool icon={<Timer size={20} />} t="Simulazione" d="Mini-test misti" to="/simulazione" />
          <Tool icon={<Target size={20} />} t="Ripasso mirato" d="Solo le difficoltà" to="/lacune" />
          <Tool icon={<BookOpen size={20} />} t="Programma" d="Syllabus completo" to="/programma" />
        </div>
      </section>
    </div>
  )
}

const StatusDot = ({ c }: { c: string }) => <span className={`h-2.5 w-2.5 rounded-full ${c}`} />
function Stat({ label, value, icon, onClick }: { label: string; value: React.ReactNode; icon: React.ReactNode; onClick?: () => void }) {
  return <Card as={onClick ? 'button' : 'div'} onClick={onClick} className="p-4"><div className="flex items-center gap-2 text-[12.5px] text-muted">{icon}{label}</div><div className="mt-1.5 text-[24px] font-bold tabular-nums tracking-tight">{value}</div></Card>
}
function Tool({ icon, t, d, to }: { icon: React.ReactNode; t: string; d: string; to: string }) {
  return <Card as="button" onClick={() => go(to)} className="p-4"><div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-primary">{icon}</div><div className="font-semibold">{t}</div><div className="text-[12.5px] text-muted">{d}</div></Card>
}
