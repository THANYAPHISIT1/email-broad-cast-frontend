import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiBaseUrl = env.VITE_API_BASE_URL

  // `vite preview` only serves the already-built dist/, so it needs no API address.
  if (isPreview) {
    return { plugins: [react()] }
  }

  if (!apiBaseUrl) {
    throw new Error(
      'VITE_API_BASE_URL is not set. Copy .env.example to .env and set the API address.'
    )
  }
  if (command === 'build' && !apiBaseUrl.startsWith('https://')) {
    throw new Error(
      `VITE_API_BASE_URL must start with https:// for a build (got "${apiBaseUrl}").`
    )
  }

  return {
    plugins: [react()],
  }
})
