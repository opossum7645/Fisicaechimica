import { ReactNode, useEffect, useRef, useState } from 'react'
import { BarChart3, BookOpen, Bookmark, Flag, Home, Radar, Search, Settings, Sigma, Target, Timer, UserRound, Zap } from 'lucide-react'
import { AtomMark } from './art'
import { go, cx, IconBtn, SubjIcon } from './ui'
import { search, SearchItem, TOPIC } from '../data'
import { useStore } from '../lib/store'

const MAIN = [
  { id: '', label: 'Home', icon: Home },
  { id: 'programma', label: 'Programma', icon: BookOpen },
  { id: 'lacune', label: 'Lacune', icon: Target },
  { id: 'progressi', label: 'Progressi', icon: BarChart3 },
]
const TABS = [...MAIN, { id: 'salvati', label: 'Preferiti', icon: Bookmark }]
const MORE = [
  { id: 'lampo', label: 'Lampo', icon: Zap },
  { id: 'scanner', label: 'Scanner lacune', icon: Radar },
  { id: 'esame', label: 'Prova d’esame', icon: Flag },
  { id: 'formulario', label: 'Formulario', icon: Sigma },
  { id: 'simulazione', label: 'Simulazione', icon: Timer },
  { id: 'salvati', label: 'Preferiti', icon: Bookmark },
  { id: 'impostazioni', label: 'Impostazioni', icon: Settings },
]

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cx('flex items-center gap-2', className)}>
      <AtomMark size={32} />
      <span className="text-[21px] font-extrabold tracking-[-0.02em]">CRAM</span>
    </div>
  )
}

export function Shell({ route, children }: { route: string; children: ReactNode }) {
  const [q, setQ] = useState(false)
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setQ(true) } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  const active = (id: string) => (id === '' ? route === '' : route === id || (id === 'programma' && route === 't') || (id === 'lacune' && (route === 'segna')))
  return (
    <div className="min-h-screen">
      {/* sidebar iPad/desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col border-r border-line bg-surface/80 px-3 pb-4 pt-safe backdrop-blur md:flex lg:w-[256px]">
        <div className="px-2 pb-4 pt-5"><Logo /></div>
        <button onClick={() => setQ(true)} className="mb-4 flex h-10 items-center gap-2 rounded-xl border border-line bg-bg px-3 text-sm text-muted hover:border-primary/40">
          <Search size={16} />Cerca<span className="ml-auto hidden rounded border border-line px-1.5 text-[10px] lg:inline">⌘K</span>
        </button>
        <nav className="space-y-0.5">
          {MAIN.map((it) => <NavItem key={it.id} {...it} on={active(it.id)} />)}
          <div className="my-3 h-px bg-line" />
          {MORE.map((it) => <NavItem key={it.id} {...it} on={active(it.id)} />)}
        </nav>
        <div className="mt-auto rounded-xl bg-tint/60 p-3 text-[12px] leading-snug text-muted">Programma ufficiale del semestre filtro · Biologia, Chimica e Propedeutica Biochimica, Fisica · 7 + 7 + 7 unità.</div>
      </aside>

      {/* header mobile */}
      <header className={cx('sticky top-0 z-30 pt-safe backdrop-blur-xl md:hidden', route === '' ? 'bg-bg/70' : 'border-b border-line/70 bg-bg/85')}>
        <div className="flex h-16 items-center justify-between px-4">
          <button onClick={() => go('/')} aria-label="Home"><Logo /></button>
          <div className="flex items-center gap-1.5">
            <IconBtn label="Cerca" onClick={() => setQ(true)}><Search size={21} /></IconBtn>
            <IconBtn label="Formulario" onClick={() => go('/formulario')}><Sigma size={21} /></IconBtn>
            <button aria-label="Profilo e impostazioni" onClick={() => go('/impostazioni')} className="ml-1 flex h-11 w-11 items-center justify-center rounded-full bg-tint text-ink transition active:scale-95"><UserRound size={22} /></button>
          </div>
        </div>
      </header>

      <main className="md:pl-[232px] lg:pl-[256px]">
        <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-5 md:px-8 md:pb-12 md:pt-10">{children}</div>
      </main>

      {/* tab bar iPhone */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/90 pb-safe backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-5">
          {TABS.map((it) => {
            const on = active(it.id)
            return (
              <button key={it.id} onClick={() => go('/' + it.id)} aria-current={on ? 'page' : undefined} className={cx('relative flex h-[62px] flex-col items-center justify-center gap-1 text-[11px] font-semibold transition', on ? 'text-primary' : 'text-muted')}>
                <it.icon size={23} strokeWidth={on ? 2.4 : 1.8} fill={on && it.id === '' ? 'currentColor' : 'none'} fillOpacity={on ? 0.18 : 0} />{it.label}
                {on && <span className="absolute bottom-1 h-[3px] w-10 rounded-full bg-primary" />}
              </button>
            )
          })}
        </div>
      </nav>
      <SearchOverlay open={q} onClose={() => setQ(false)} />
    </div>
  )
}

function NavItem({ id, label, icon: Icon, on }: { id: string; label: string; icon: any; on: boolean }) {
  const gapCount = useStore((s) => (id === 'lacune' ? Object.values(s.progress).filter((p) => p.status !== 'acquired' && (p.sessions || p.diagScore !== undefined)).length : 0))
  return (
    <button onClick={() => go('/' + id)} className={cx('flex h-10 w-full items-center gap-3 rounded-xl px-3 text-[14.5px] font-medium transition', on ? 'bg-tint text-primary' : 'text-ink/80 hover:bg-ink/5')}>
      <Icon size={18} strokeWidth={on ? 2.3 : 1.9} />{label}
      {gapCount > 0 && <span className="ml-auto rounded-full bg-warn/20 px-1.5 text-[11px] font-bold text-[rgb(var(--warn))]">{gapCount}</span>}
    </button>
  )
}

const KIND = { topic: 'Argomento', sub: 'Sottocapitolo', formula: 'Formula', concept: 'Concetto' }
export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [text, setText] = useState('')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (open) { setText(''); setTimeout(() => ref.current?.focus(), 30) } }, [open])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  const res = search(text)
  const pickIt = (it: SearchItem) => { onClose(); go(`/t/${it.topicId}`) }
  const suggestions = ['Bernoulli', 'pH', 'Henderson', 'osmosi', 'Ohm', 'emivita', 'SN2', 'punto isoelettrico']
  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#0b1020]/40 backdrop-blur-[2px] md:items-start md:pt-[12vh]" onClick={onClose}>
      <div className="anim-in flex h-full w-full flex-col bg-surface pt-safe md:h-auto md:max-h-[70vh] md:max-w-xl md:rounded-2xl md:pt-0 md:shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <Search size={18} className="text-muted" />
          <input ref={ref} value={text} onChange={(e) => setText(e.target.value)} placeholder="Cerca argomenti, formule, concetti…" className="h-10 flex-1 bg-transparent text-[16px] outline-none" />
          <button onClick={onClose} className="text-sm font-semibold text-primary">Chiudi</button>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {!text && (
            <div className="p-3">
              <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">Prova con</div>
              <div className="flex flex-wrap gap-2">{suggestions.map((s) => <button key={s} onClick={() => setText(s)} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-primary/40">{s}</button>)}</div>
            </div>
          )}
          {text && !res.length && <div className="p-6 text-center text-sm text-muted">Nessun risultato per “{text}”. Prova un termine più generale.</div>}
          {res.map((it, i) => (
            <button key={i} onClick={() => pickIt(it)} className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-ink/5">
              <span className={cx('mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase', it.kind === 'formula' ? 'bg-warn/15 text-[rgb(var(--warn))]' : it.kind === 'topic' ? 'bg-tint text-primary' : 'bg-ink/5 text-muted')}>{KIND[it.kind]}</span>
              <span className="min-w-0 flex-1"><span className="block truncate font-medium">{it.label}</span><span className="block truncate text-[12.5px] text-muted">{it.detail}</span></span>
              {TOPIC[it.topicId] ? <SubjIcon s={TOPIC[it.topicId].subject} size={15} className="mt-1 text-muted" /> : <Sigma size={15} className="mt-1 text-muted" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
