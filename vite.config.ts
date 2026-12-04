import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves this repo at /Palacioferreyra/. Local dev stays at /.
const base = process.env.GITHUB_PAGES === 'true' ? '/Palacioferreyra/' : '/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
