import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { blogPosts } from './src/data/blogPosts.js'

const SITE_URL = 'https://chamaradilshan.vercel.app'

/* Writes sitemap.xml at build time, so new blog posts are added automatically */
const sitemap = () => ({
  name: 'sitemap',
  apply: 'build',
  generateBundle() {
    const pages = [
      { url: '/' },
      { url: '/blog' },
      ...blogPosts.map(p => ({
        url: `/blog/${p.slug}`,
        lastmod: new Date(`${p.date} UTC`).toISOString().slice(0, 10),
      })),
    ]
    const entries = pages.map(({ url, lastmod }) =>
      `  <url><loc>${SITE_URL}${url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
    })
  },
})

export default defineConfig({
  plugins: [react(), sitemap()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@data': path.resolve(__dirname, './src/data'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
  assetsInclude: ['**/*.md'],
})
