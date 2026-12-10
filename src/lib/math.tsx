import katex from 'katex'
import { memo } from 'react'

const cache = new Map<string, string>()
export function texHtml(tex: string, display = false): string {
  const k = (display ? 'D' : 'I') + tex
  let h = cache.get(k)
  if (h === undefined) {
    try { h = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' }) } catch { h = tex }
    cache.set(k, h)
  }
  return h
}

/** Renders text with $inline TeX$ and **bold** segments. */
export const Rich = memo(function Rich({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\$[^$]+\$)/g)
  return (
    <span className={className}>
      {parts.map((p, i) => {
        if (p.startsWith('$') && p.endsWith('$') && p.length > 1) return <span key={i} className="katex-inline" dangerouslySetInnerHTML={{ __html: texHtml(p.slice(1, -1)) }} />
        const bold = p.split(/(\*\*[^*]+\*\*)/g)
        return bold.map((b, j) => (b.startsWith('**') ? <strong key={`${i}-${j}`} className="font-semibold">{b.slice(2, -2)}</strong> : <span key={`${i}-${j}`}>{b}</span>))
      })}
    </span>
  )
})

export const Tex = memo(function Tex({ tex, className = '' }: { tex: string; className?: string }) {
  return <div className={`formula-block ${className}`} dangerouslySetInnerHTML={{ __html: texHtml(tex, true) }} />
})
