import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { resolve } from 'path'

// imprime un identificativo di build nel service worker, così gli aggiornamenti invalidano la cache
const stampSw = () => ({
  name: 'stamp-sw',
  closeBundle() {
    const p = resolve(__dirname, 'dist/sw.js')
    if (existsSync(p)) writeFileSync(p, readFileSync(p, 'utf8').replace('__BUILD__', Date.now().toString(36)))
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile(), stampSw()],
  build: { assetsInlineLimit: 100000000, cssCodeSplit: false, chunkSizeWarningLimit: 5000 },
})
