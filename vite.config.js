import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Copie dist/index.html en dist/404.html : ainsi, un rafraîchissement ou une
// ouverture directe de /films, /ajouter, /favoris fonctionne sur GitHub Pages.
function copier404() {
  return {
    name: 'copier-404',
    closeBundle() {
      copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // En production le site est servi dans https://<pseudo>.github.io/Films-cine/
  base: command === 'build' ? '/Films-cine/' : '/',
  plugins: [react(), copier404()],
}))
