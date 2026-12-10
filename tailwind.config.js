/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        tint: 'rgb(var(--tint) / <alpha-value>)',
        ok: 'rgb(var(--ok) / <alpha-value>)',
        warn: 'rgb(var(--warn) / <alpha-value>)',
        bad: 'rgb(var(--bad) / <alpha-value>)',
        violet: 'rgb(var(--violet) / <alpha-value>)',
        navy: 'rgb(var(--navy) / <alpha-value>)',
      },
      fontFamily: { sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 1px 2px rgba(23,32,51,.04), 0 4px 16px rgba(23,32,51,.04)', soft: '0 2px 6px rgba(23,32,51,.04), 0 12px 32px -8px rgba(40,60,140,.12)' },
    },
  },
}
