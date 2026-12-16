import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './': every file is found relative to the page, so the built folder works wherever Harmonic serves it (each version has its own address).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true },
})
