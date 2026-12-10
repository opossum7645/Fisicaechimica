import { useId } from 'react'
export function AtomMark({ size = 36, className = '' }: { size?: number; className?: string }) {
  const id = 'am' + useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="48" y2="48"><stop stopColor="#5b8cff" /><stop offset="1" stopColor="#2f4fd0" /></linearGradient></defs>
      <g stroke={`url(#${id})`} strokeWidth="3.2" fill="none">
        <ellipse cx="24" cy="24" rx="20" ry="8.5" />
        <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(120 24 24)" />
      </g>
      <circle cx="24" cy="24" r="4.6" fill={`url(#${id})`} />
    </svg>
  )
}

