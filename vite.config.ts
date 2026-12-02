import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Padrões quando não houver .env (veja .env.example).
process.env.VITE_SITE_URL ||= 'https://clinica-aurora-8uz.pages.dev'
process.env.VITE_ROBOTS ||= 'noindex, nofollow'

// `npm run build:single` gera um único index.html (útil para preview/demo).
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
}))
