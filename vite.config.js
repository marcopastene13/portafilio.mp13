import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona en Vercel, Render o cualquier subcarpeta
export default defineConfig({ base: './', plugins: [react()] })
