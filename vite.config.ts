import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

function ogAbsoluteUrlPlugin(): Plugin {
  return {
    name: 'og-absolute-url',
    transformIndexHtml(html) {
      const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      if (!host) return html
      const origin = `https://${host}`
      return html
        .replace(/content="\/og-image\.jpg\?v=2"/g, `content="${origin}/og-image.jpg?v=2"`)
        .replace(/<meta property="og:type"/, `<meta property="og:url" content="${origin}/" />\n  <meta property="og:type"`)
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), react(), ogAbsoluteUrlPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})
