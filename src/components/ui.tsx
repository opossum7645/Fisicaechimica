import { ReactNode, useEffect, useState } from 'react'
import { X } from 'lucide-react'
import type { Status } from '../lib/store'

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')

// ── routing ──────────────────────────────────────────────
export const parseHash = (h: string): string[] => {
  const s = decodeURIComponent(h.replace(/^#\/?/, ''))
  if (!s || s === 'home') return []
  if (s.includes('/')) return s.split('/').filter(Boolean) // vecchi link
  const i = s.indexOf('-')
  return i < 0 ? [s] : [s.slice(0, i), s.slice(i + 1)]
}
export const toHash = (path: string) => { const parts = path.split('/').filter(Boolean); return '#' + (parts.length ? parts.join('-') : 'home') }
export function useRoute(): string[] {
  const get = () => parseHash(window.location.hash)
  const [r, setR] = useState(get)
  useEffect(() => { const f = () => setR(get()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }, [])
  return r
}
export const go = (path: string) => { const h = toHash(path); if (window.location.hash === h) window.dispatchEvent(new HashChangeEvent('hashchange')); else window.location.hash = h; window.scrollTo({ top: 0 }) }

// ── dialogo di conferma in-page (confirm() non è disponibile in tutti i contesti) ──
type Ask = { msg: string; ok: string; danger?: boolean; resolve: (v: boolean) => void }
let askState: Ask | null = null
const askListeners = new Set<() => void>()
export function ask(msg: string, ok = 'Conferma', danger = false): Promise<boolean> {
  return new Promise((resolve) => { askState = { msg, ok, danger, resolve }; askListeners.forEach((l) => l()) })
}
export function ConfirmHost() {
  const [, set] = useState(0)
  useEffect(() => { const l = () => set((x) => x + 1); askListeners.add(l); return () => { askListeners.delete(l) } }, [])
  if (!askState) return null
  const a = askState
  const done = (v: boolean) => { askState = null; askListeners.forEach((l) => l()); a.resolve(v) }
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#0b1020]/40 backdrop-blur-[2px] md:items-center" role="alertdialog" aria-modal="true" onClick={() => done(false)}>
      <div className="anim-in w-full rounded-t-3xl bg-surface p-6 pb-[calc(24px+var(--sab))] shadow-2xl md:max-w-sm md:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <p className="text-[16px] leading-relaxed">{a.msg}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Btn variant="secondary" onClick={() => done(false)}>Annulla</Btn>
          <Btn className={a.danger ? '!bg-bad' : ''} onClick={() => done(true)}>{a.ok}</Btn>
        </div>
      </div>
    </div>
  )
}

// ── primitives ───────────────────────────────────────────
export function Card({ children, className, onClick, as = 'div' }: { children: ReactNode; className?: string; onClick?: () => void; as?: 'div' | 'button' }) {
  const C = as as any
  return <C onClick={onClick} className={cx('rounded-2xl border border-line bg-surface shadow-card', onClick && 'text-left transition hover:border-primary/40 active:scale-[.99] w-full', className)}>{children}</C>
}

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'ok'
export function Btn({ children, onClick, variant = 'primary', className, disabled, size = 'md', type = 'button', icon }: { children?: ReactNode; onClick?: () => void; variant?: BtnVariant; className?: string; disabled?: boolean; size?: 'sm' | 'md' | 'lg'; type?: 'button' | 'submit'; icon?: ReactNode }) {
  const v: Record<BtnVariant, string> = {
    primary: 'bg-primary text-white hover:brightness-110 shadow-sm',
    secondary: 'bg-surface text-ink border border-line hover:border-primary/40',
    ghost: 'text-muted hover:text-ink hover:bg-ink/5',
    soft: 'bg-tint text-primary hover:brightness-[.98]',
    ok: 'bg-ok text-white hover:brightness-110',
  }
  const s = { sm: 'h-9 px-3 text-sm rounded-lg', md: 'h-11 px-4 text-[15px] rounded-xl', lg: 'h-14 px-5 text-base rounded-2xl' }[size]
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cx('inline-flex items-center justify-center gap-2 font-semibold transition active:scale-[.98] disabled:opacity-40 disabled:pointer-events-none select-none', v[variant], s, className)}>
      {icon}{children}
    </button>
  )
}

export function IconBtn({ children, onClick, label, className }: { children: ReactNode; onClick?: () => void; label: string; className?: string }) {
  return <button aria-label={label} title={label} onClick={onClick} className={cx('inline-flex h-10 w-10 items-center justify-center rounded-xl text-muted transition hover:bg-ink/5 hover:text-ink active:scale-95', className)}>{children}</button>
}

export function Bar({ value, className, tone = 'primary' }: { value: number; className?: string; tone?: 'primary' | 'ok' | 'warn' | 'bad' | 'auto' }) {
  const v = Math.max(0, Math.min(100, value))
  const t = tone === 'auto' ? (v >= 75 ? 'ok' : v >= 50 ? 'warn' : v > 0 ? 'bad' : 'primary') : tone
  const bg = { primary: 'bg-primary', ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad' }[t]
  return <div className={cx('h-1.5 w-full overflow-hidden rounded-full bg-line', className)}><div className={cx('h-full rounded-full transition-all duration-500', bg)} style={{ width: `${v}%` }} /></div>
}

export function Ring({ value, size = 56, stroke = 5, label, color }: { value: number; size?: number; stroke?: number; label?: string; color?: string }) {
  const r = (size - stroke) / 2; const C = 2 * Math.PI * r; const v = Math.max(0, Math.min(100, value))
  const col = color || (v >= 75 ? 'rgb(var(--ok))' : v >= 50 ? 'rgb(var(--warn))' : 'rgb(var(--primary))')
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--line))" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - v / 100)} style={{ transition: 'stroke-dashoffset .6s' }} />
      </svg>
      <span className="absolute text-[13px] font-semibold tabular-nums">{label ?? `${Math.round(v)}%`}</span>
    </div>
  )
}

const STATUS_STYLE: Record<Status, string> = { todo: 'bg-ink/5 text-muted', consolidate: 'bg-warn/15 text-[rgb(var(--warn))]', acquired: 'bg-ok/12 text-ok' }
const STATUS_TXT: Record<Status, string> = { todo: 'Da studiare', consolidate: 'Da consolidare', acquired: 'Acquisito' }
export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return <span className={cx('inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold', STATUS_STYLE[status], className)}>
    <span className={cx('h-1.5 w-1.5 rounded-full', status === 'acquired' ? 'bg-ok' : status === 'consolidate' ? 'bg-warn' : 'bg-muted/60')} />{STATUS_TXT[status]}</span>
}

export function Pill({ children, tone = 'muted', className }: { children: ReactNode; tone?: 'muted' | 'primary' | 'ok' | 'warn' | 'bad'; className?: string }) {
  const t = { muted: 'bg-ink/5 text-muted', primary: 'bg-tint text-primary', ok: 'bg-ok/12 text-ok', warn: 'bg-warn/15 text-[rgb(var(--warn))]', bad: 'bg-bad/12 text-bad' }[tone]
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold', t, className)}>{children}</span>
}

export function SectionTitle({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return <div className={cx('mb-3 flex items-end justify-between gap-3', className)}><h2 className="text-[13px] font-semibold uppercase tracking-wide text-muted">{children}</h2>{action}</div>
}

export function PageTitle({ title, sub, right }: { title: string; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div><h1 className="text-[26px] font-bold tracking-tight md:text-3xl">{title}</h1>{sub && <p className="mt-1 text-[15px] text-muted">{sub}</p>}</div>
      {right}
    </div>
  )
}

export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-primary">{icon}</div>
      <div className="font-semibold">{title}</div>
      <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function Segmented<T extends string>({ value, onChange, options, className }: { value: T; onChange: (v: T) => void; options: { v: T; label: ReactNode }[]; className?: string }) {
  return (
    <div className={cx('inline-flex rounded-xl bg-ink/5 p-1', className)}>
      {options.map((o) => (
        <button key={o.v} onClick={() => onChange(o.v)} className={cx('min-h-[36px] flex-1 rounded-lg px-3 text-sm font-semibold transition', value === o.v ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink')}>{o.label}</button>
      ))}
    </div>
  )
}

export function Sheet({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title?: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[#0b1020]/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className={cx('anim-in relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-surface pb-safe shadow-2xl md:rounded-3xl', wide ? 'md:max-w-2xl' : 'md:max-w-lg')}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/95 px-5 py-3 backdrop-blur">
          <div className="font-semibold">{title}</div>
          <IconBtn label="Chiudi" onClick={onClose}><X size={20} /></IconBtn>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cx('relative h-7 w-12 rounded-full transition', on ? 'bg-primary' : 'bg-line')}>
      <span className={cx('absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all', on ? 'left-[22px]' : 'left-0.5')} />
    </button>
  )
}

// ── icone e colori per materia ──
import { Atom as _Atom, FlaskConical as _Flask, Dna as _Dna } from 'lucide-react'
import type { Subject as _Subject } from '../data/types'
export const SUBJ_ICON: Record<_Subject, typeof _Atom> = { fis: _Atom, chim: _Flask, bio: _Dna }
/** classe di colore (testo e sfondo tenue) per materia */
export const SUBJ_TONE: Record<_Subject, { fg: string; bg: string; ring: string; wave: string }> = {
  fis: { fg: 'text-primary', bg: 'bg-tint', ring: 'rgb(var(--primary))', wave: 'rgb(var(--primary) / .08)' },
  chim: { fg: 'text-violet', bg: 'bg-violet/10', ring: 'rgb(var(--violet))', wave: 'rgb(var(--violet) / .08)' },
  bio: { fg: 'text-ok', bg: 'bg-ok/10', ring: 'rgb(var(--ok))', wave: 'rgb(var(--ok) / .08)' },
}
export function SubjIcon({ s, size = 18, className = '' }: { s: _Subject; size?: number; className?: string }) {
  const I = SUBJ_ICON[s]
  return <I size={size} className={className} />
}
