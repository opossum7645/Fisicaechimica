import { Component, ReactNode, useEffect } from 'react'
import { Shell } from './components/Layout'
import { Btn, ConfirmHost, useRoute } from './components/ui'
import { useStore } from './lib/store'
import { onSyncStatus, syncStatus } from './lib/cloud'
import { useSyncExternalStore } from 'react'
import Home from './screens/Home'
import Program, { Pick } from './screens/Program'
import TopicPage from './screens/TopicPage'
import Session from './screens/Session'
import { Formulary, Gaps, NotFound, Onboarding, Progress, Saved, Settings, Simulation } from './screens/Others'
import { Esame, Lampo, Scanner, Segna } from './screens/Fast'

class Boundary extends Component<{ children: ReactNode }, { err: Error | null }> {
  state = { err: null as Error | null }
  static getDerivedStateFromError(err: Error) { return { err } }
  render() {
    if (!this.state.err) return this.props.children
    return (
      <div className="mx-auto max-w-md px-6 pt-24 text-center">
        <h1 className="text-xl font-bold">Qualcosa è andato storto</h1>
        <p className="mt-2 text-sm text-muted">I tuoi progressi sono al sicuro. Torna alla home e riprova.</p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-ink/5 p-3 text-left text-[11px] text-muted">{this.state.err.message}</pre>
        <Btn className="mt-4" onClick={() => { this.setState({ err: null }); window.location.hash = '#home' }}>Torna alla home</Btn>
      </div>
    )
  }
}

function useTheme() {
  const theme = useStore((s) => s.theme)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches)
      document.documentElement.classList.toggle('dark', dark)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0D111A' : '#F7F8FA')
    }
    apply(); mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])
}

export default function App() {
  useTheme()
  const r = useRoute()
  const onboarded = useStore((s) => s.onboarded)
  const sync = useSyncExternalStore(onSyncStatus, syncStatus)
  const [a, b] = r
  let page: ReactNode
  if (a === 'sessione') return <Boundary><Session /><ConfirmHost /></Boundary>
  switch (a) {
    case undefined: page = <Home />; break
    case 'programma': page = <Program key={b} subject={b} />; break
    case 't': page = <TopicPage key={b} id={b} />; break
    case 'colma': page = <Pick />; break
    case 'lacune': page = <Gaps />; break
    case 'progressi': page = <Progress />; break
    case 'formulario': page = <Formulary />; break
    case 'salvati': page = <Saved />; break
    case 'simulazione': page = <Simulation key={b} preset={b} />; break
    case 'impostazioni': page = <Settings />; break
    case 'lampo': page = <Lampo key={b || 'auto'} target={b} />; break
    case 'scanner': page = <Scanner />; break
    case 'segna': page = <Segna />; break
    case 'esame': page = <Esame />; break
    default: page = <NotFound />
  }
  return (
    <Boundary>
      <Shell route={a || ''}>{page}</Shell>
      {!onboarded && sync !== 'connecting' && <Onboarding />}
      <ConfirmHost />
    </Boundary>
  )
}
