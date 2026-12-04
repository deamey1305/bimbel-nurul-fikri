import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE dipakai hanya untuk GitHub Pages (mis. /nama-repo/). Vercel/Netlify cukup default "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
