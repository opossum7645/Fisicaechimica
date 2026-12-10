/**
 * Sincronizzazione dei progressi tra dispositivi (iPhone, iPad, computer) tramite il database
 * per-utente della pagina. Se non disponibile, l’app funziona interamente in locale.
 * Lo stato è diviso in pochi documenti privati: data/users/<id>/{profile,progress,history,active}.
 */
import { getState, setStateRaw, subscribeRaw, State } from './store'

type Slice = 'profile' | 'progress' | 'history' | 'active' | 'qs'
const PICK: Record<Slice, (s: State) => Partial<State>> = {
  profile: (s) => ({ name: s.name, theme: s.theme, onboarded: s.onboarded, favF: s.favF, favC: s.favC, studyMs: s.studyMs, sims: s.sims, answerMode: s.answerMode, self: s.self, records: s.records, exams: s.exams, mlog: s.mlog }),
  qs: (s) => ({ qs: s.qs }),
  progress: (s) => ({ progress: s.progress }),
  history: (s) => ({ history: s.history }),
  active: (s) => ({ active: s.active }),
}
const DELAY: Record<Slice, number> = { profile: 4000, progress: 1500, history: 1500, active: 8000, qs: 3000 }
const SLICES = Object.keys(PICK) as Slice[]
const TKEY = 'cram:v1:t'

let status: 'local' | 'connecting' | 'synced' | 'error' = 'local'
const statusListeners = new Set<() => void>()
export const syncStatus = () => status
export const onSyncStatus = (l: () => void) => { statusListeners.add(l); return () => { statusListeners.delete(l) } }
const setStatus = (s: typeof status) => { status = s; statusListeners.forEach((l) => l()) }

function loadT(): Record<Slice, number> {
  try { return { profile: 0, progress: 0, history: 0, active: 0, qs: 0, ...JSON.parse(localStorage.getItem(TKEY) || '{}') } } catch { return { profile: 0, progress: 0, history: 0, active: 0, qs: 0 } }
}
const localT = loadT()
const saveT = () => { try { localStorage.setItem(TKEY, JSON.stringify(localT)) } catch { /* */ } }

export async function startCloud() {
  const framed = (() => { try { return window.parent !== window } catch { return true } })()
  if (framed) setStatus('connecting')
  let c = (window as any).claude
  for (let i = 0; i < 30 && !(c && typeof c.use === 'function'); i++) { await new Promise((r) => setTimeout(r, 100)); c = (window as any).claude }
  if (!c || typeof c.use !== 'function') { setStatus('local'); return }
  setStatus('connecting')
  let db: any, uid: string
  try {
    const [d, u] = await Promise.all([c.use('db'), c.use('user')])
    if (!d || !u) { setStatus('local'); return }
    db = d; uid = await u.id()
    if (!uid) { setStatus('local'); return }
  } catch { setStatus('local'); return }

  const col = db.collection('data/users/' + uid)
  const answered: Record<Slice, boolean> = { profile: false, progress: false, history: false, active: false, qs: false }
  const timers: Partial<Record<Slice, number>> = {}
  const busy: Record<Slice, boolean> = { profile: false, progress: false, history: false, active: false, qs: false }
  const again: Record<Slice, boolean> = { profile: false, progress: false, history: false, active: false, qs: false }
  let applying = false

  const push = async (k: Slice) => {
    if (!answered[k]) return
    if (busy[k]) { again[k] = true; return }
    busy[k] = true
    try { await col.doc(k).set({ json: JSON.stringify(PICK[k](getState())), t: localT[k] }); setStatus('synced') } catch { setStatus('error') }
    busy[k] = false
    if (again[k]) { again[k] = false; schedule(k) }
  }
  const schedule = (k: Slice) => { window.clearTimeout(timers[k]); timers[k] = window.setTimeout(() => push(k), DELAY[k]) }

  // modifiche locali → segna la fetta come cambiata e programma l’invio
  subscribeRaw((prev, next) => {
    if (applying) return
    for (const k of SLICES) {
      const a = PICK[k](prev), b = PICK[k](next)
      if (Object.keys(b).some((f) => (a as any)[f] !== (b as any)[f])) { localT[k] = Date.now(); saveT(); schedule(k) }
    }
  })
  window.addEventListener('pagehide', () => { for (const k of SLICES) if (timers[k]) { window.clearTimeout(timers[k]); push(k) } })

  const timeout = window.setTimeout(() => { if (status === 'connecting') setStatus('error') }, 10000)
  for (const k of SLICES) {
    col.doc(k).onSnapshot((snap: any) => {
      if (snap.metadata?.fromCache) return
      window.clearTimeout(timeout)
      answered[k] = true
      setStatus('synced')
      if (snap.exists) {
        const d = snap.data() as { json?: string; t?: number }
        const rt = Number(d?.t) || 0
        if (rt > localT[k] && typeof d.json === 'string') {
          try {
            const part = JSON.parse(d.json)
            applying = true
            setStateRaw((s) => ({ ...s, ...part }))
            applying = false
            localT[k] = rt; saveT()
          } catch { applying = false }
        } else if (rt < localT[k]) schedule(k)
      } else if (localT[k] > 0) schedule(k)
    }, () => setStatus('error'))
  }
}
