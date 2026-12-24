import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Social previews need absolute image URLs. Netlify sets URL to the main site address at build time. */
function siteUrl(): Plugin {
  const base = process.env.SITE_URL ?? (process.env.NETLIFY ? process.env.URL : '') ?? ''
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', base.replace(/\/$/, '')),
  }
}

export default defineConfig({ plugins: [react(), siteUrl()] })
