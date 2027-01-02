import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { blogPosts } from './src/data/blogPosts.js'
import { BLOG, HOME, SITE_URL, postMeta } from './src/data/site.js'

const escapeAttr = text =>
  text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/* Fills in the title, description and link preview tags of index.html for one page */
const setMeta = (html, { path, title, description, shareDescription = description, type = 'website' }) => {
  const tags = {
    'name="description"': description,
    'property="og:type"': type,
    'property="og:url"': SITE_URL + path,
    'property="og:title"': title,
    'property="og:description"': shareDescription,
    'name="twitter:url"': SITE_URL + path,
    'name="twitter:title"': title,
    'name="twitter:description"': shareDescription,
  }
  const replaceOnce = (text, pattern, value) => {
    if (!pattern.test(text)) throw new Error(`index.html is missing ${pattern}`)
    return text.replace(pattern, () => value)
  }
  return Object.entries(tags).reduce(
    (text, [tag, value]) =>
      replaceOnce(text, new RegExp(`<meta ${tag} content="[^"]*" />`), `<meta ${tag} content="${escapeAttr(value)}" />`),
    replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`),
  )
}

/* LinkedIn, WhatsApp and others read the HTML without running the app, so each blog
   page gets its own HTML file with its own title and description */
const pageMeta = () => ({
  name: 'page-meta',
  enforce: 'post',
  transformIndexHtml: html => setMeta(html, HOME),
  generateBundle(_, bundle) {
    const html = bundle['index.html'].source
    for (const page of [BLOG, ...blogPosts.map(postMeta)]) {
      this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: setMeta(html, page) })
    }
  },
})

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
  plugins: [react(), sitemap(), pageMeta()],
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
