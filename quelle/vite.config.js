// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

// "vorschau" baut eine einzelne HTML-Datei (für die Claude-Vorschau),
// der normale Build ist für GitHub Pages gedacht (relative Pfade).
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'vorschau' ? [vue(), viteSingleFile()] : [vue()],
  build: {
    outDir: mode === 'vorschau' ? 'dist-vorschau' : 'dist'
  }
}))
