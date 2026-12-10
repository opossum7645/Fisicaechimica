import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { startCloud } from './lib/cloud'

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)

startCloud()

// Web app installabile: service worker solo quando la pagina è servita da sola (es. GitHub Pages)
const framed = (() => { try { return window.self !== window.top } catch { return true } })()
if ('serviceWorker' in navigator && !framed && location.protocol === 'https:') {
  window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { /* offline non disponibile */ }) })
}

