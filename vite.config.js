import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

export default defineConfig(({ command }) => ({
  plugins: [tailwindcss(), react(), cloudflare({
    // Dev serves the source index; localized HTML exists only after the build.
    // Keep deep-link fallback for HMR without changing deployed 404 behavior.
    config: command === 'serve'
      ? config => ({ assets: { ...config.assets, not_found_handling: 'single-page-application' } })
      : undefined,
  })],
}))
