import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from a GitHub Pages *project* site, so everything lives under
// /<repo>/ rather than the domain root. This must match the repo name exactly
// or the built index.html requests its JS and CSS from the wrong path and the
// page renders blank.
//
// Note `base` alone is not sufficient: Vite only rewrites paths it can see at
// build time. Runtime string literals pointing at `public/` are rewritten
// separately via src/data/assetUrl.js.
export default defineConfig({
  base: '/redux-camp-onboarding/',
  plugins: [react()],
  server: {
    port: 5173,
  },
})
