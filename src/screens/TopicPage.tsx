import { useState } from 'react'
import { AlertTriangle, ArrowLeft, CheckCircle2, ListChecks } from 'lucide-react'
import { Bar, Btn, Card, Empty, Pill, SectionTitle, Segmented, StatusBadge, cx, go } from '../components/ui'
import { Zap } from 'lucide-react'
import { ConceptCard, FormulaCard, Lesson } from '../components/content'
import { ModePicker } from './Program'
import { SUBJECTS, TOPIC } from '../data'
import { LEVEL_LABEL, Mode, SkillKey, errLabel, prog, setSelf, useStore } from '../lib/store'

export const SKILL_LABEL: Record<SkillKey, string> = { teoria: 'Conoscenza teorica', formule: 'Formule', applicazione: 'Applicazione', risoluzione: 'Risoluzione esercizi' }

export default function TopicPage({ id }: { id: string }) {
  const t = TOPIC[id]
  const p = useStore((s) => prog(s, id))
  const self = useStore((s) => s.self[id])
  const [tab, setTab] = useState<'teoria' | 'concetti' | 'formule'>(TOPIC[id]?.lesson?.length ? 'teoria' : 'concetti')
  if (!t) return <Empty icon={<AlertTriangle />} title="Argomento non trovato" text="Il link potrebbe essere vecchio." />
  const suggested: Mode = p.status === 'acquired' ? 'rapida' : p.sessions === 0 && p.diagScore === undefined ? 'standard' : p.mastery < 40 ? 'completa' : 'standard'
  const errs = Object.entries(p.errors).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
  return (
    <div>
      <button onClick={() => (history.length > 1 ? history.back() : go('/programma'))} className="mb-4 flex items-center gap-1 text-sm font-semibold text-primary"><ArrowLeft size={16} />Indietro</button>
      <div className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-muted">{SUBJECTS[t.subject].name} · Unità {t.unitN} · {t.unitTitle}</div>
      <div className="flex flex-wrap items-center gap-3"><h1 className="text-[26px] font-bold leading-tight tracking-tight md:text-3xl">{t.title}</h1><StatusBadge status={p.status} /></div>

      <section className="mt-6">
        <SectionTitle>Colma questa lacuna</SectionTitle>
        <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_auto]">
          <Btn size="lg" onClick={() => go(`/lampo/${id}`)} icon={<Zap size={18} />}>Lampo · 3 minuti</Btn>
          <div className="grid grid-cols-3 gap-1.5">
            {([['no', 'Non so'], ['dubbio', 'Incerto'], ['ok', 'So']] as const).map(([m, l]) => <button key={m} onClick={() => setSelf(id, self === m ? null : m)} className={cx('h-14 rounded-2xl border px-3 text-[13px] font-semibold sm:h-14', self === m ? (m === 'no' ? 'border-bad bg-bad/10 text-bad' : m === 'dubbio' ? 'border-warn bg-warn/15 text-[rgb(var(--warn))]' : 'border-ok bg-ok/10 text-ok') : 'border-line text-muted')}>{l}</button>)}
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">

          <section>
            <Segmented value={tab} onChange={setTab} className="mb-3 w-full md:w-auto" options={[...(t.lesson?.length ? [{ v: 'teoria' as const, label: 'Teoria' }] : []), { v: 'concetti' as const, label: `Schede (${t.concepts.length})` }, { v: 'formule' as const, label: `Formule (${t.formulas.length})` }]} />
            {tab === 'teoria' && t.lesson && <Lesson sections={t.lesson} />}
            {tab === 'concetti' && <div className="space-y-3">{t.concepts.map((c) => <ConceptCard key={c.id} c={c} favKey={`${id}/${c.id}`} defaultOpen={false} state={p.weak.includes(c.id) ? 'weak' : undefined} />)}</div>}
            {tab === 'formule' && (t.formulas.length
              ? <div className="grid gap-3 xl:grid-cols-2">{t.formulas.map((f) => <FormulaCard key={f.id} f={f} favKey={`${id}/${f.id}`} compact />)}</div>
              : <Empty icon={<ListChecks size={20} />} title="Argomento qualitativo" text="Qui non ci sono formule da memorizzare: contano concetti, strutture e reattività." />)}
          </section>
          <section>
            <SectionTitle>Percorso guidato: diagnosi → lezione → esercizi → verifica</SectionTitle>
            <ModePicker topicId={id} suggested={suggested} />
          </section>
        </div>

        <aside className="space-y-4">
          <Card className="p-4">
            <div className="mb-3 flex items-center justify-between"><div className="text-sm font-semibold">Padronanza</div><span className="text-[22px] font-bold tabular-nums">{p.mastery}%</span></div>
            {(Object.keys(SKILL_LABEL) as SkillKey[]).map((k) => (
              <div key={k} className="mb-2.5"><div className="mb-1 flex justify-between text-[13px]"><span className="text-muted">{SKILL_LABEL[k]}</span><span className="tabular-nums">{p.skills[k] >= 0 ? `${p.skills[k]}%` : '—'}</span></div><Bar value={Math.max(0, p.skills[k])} tone="auto" /></div>
            ))}
            <div className="mt-3 space-y-1 border-t border-line pt-3 text-[12.5px] text-muted">
              {p.level && <div>Ultimo esito: <b className="text-ink">{LEVEL_LABEL[p.level]}</b></div>}
              <div>Ultima verifica: {p.lastTest ? new Date(p.lastTest).toLocaleDateString('it-IT') : 'mai'}</div>
              <div>Ultima ripetizione: {p.lastReview ? new Date(p.lastReview).toLocaleDateString('it-IT') : 'mai'}</div>
              <div>Sessioni completate: {p.sessions}</div>
            </div>
          </Card>
          {errs.length > 0 && (
            <Card className="p-4">
              <div className="mb-2 text-sm font-semibold">Errori ricorrenti</div>
              {errs.map(([k, v]) => <div key={k} className="flex justify-between py-1 text-[13.5px]"><span>{errLabel(k)}</span><Pill tone="warn">{v}×</Pill></div>)}
            </Card>
          )}
          <Card className="p-4">
            <div className="mb-2 text-sm font-semibold">Nel programma ufficiale</div>
            <ul className="space-y-1.5">{t.syl.map((x) => <li key={x} className="flex gap-2 text-[13.5px]"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-primary/70" />{x}</li>)}</ul>
          </Card>
          {t.prereq && t.prereq.length > 0 && (
            <Card className="p-4">
              <div className="mb-2 text-sm font-semibold">Prerequisiti</div>
              {t.prereq.filter((x) => TOPIC[x]).map((x) => <button key={x} onClick={() => go(`/t/${x}`)} className="block py-1 text-left text-[13.5px] font-medium text-primary">{TOPIC[x].title}</button>)}
            </Card>
          )}
        </aside>
      </div>
    </div>
  )
}
