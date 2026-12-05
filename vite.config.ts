import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { content, profile } from './src/data/portfolio.ts'
import { structuredData } from './src/lib/seo.ts'

const meta = content.en.meta
const siteUrl = profile.siteUrl ? `${profile.siteUrl.replace(/\/$/, '')}/` : ''
const socialImage = siteUrl ? new URL('social-preview-en.png', siteUrl).href : './social-preview-en.png'

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-metadata',
    transformIndexHtml() {
      return [
        { tag: 'title', children: meta.title },
        { tag: 'meta', attrs: { name: 'description', content: meta.description } },
        { tag: 'meta', attrs: { name: 'author', content: content.en.name } },
        { tag: 'meta', attrs: { name: 'robots', content: 'index, follow, max-image-preview:large' } },
        ...Object.entries({ type: 'website', site_name: content.en.name, title: meta.title, description: meta.description, locale: meta.locale, 'locale:alternate': content.ar.meta.locale, image: socialImage, 'image:width': '1200', 'image:height': '630', 'image:alt': meta.imageAlt }).map(([key, value]) => ({ tag: 'meta', attrs: { property: `og:${key}`, content: value } })),
        ...Object.entries({ card: 'summary_large_image', title: meta.title, description: meta.description, image: socialImage, 'image:alt': meta.imageAlt }).map(([key, value]) => ({ tag: 'meta', attrs: { name: `twitter:${key}`, content: value } })),
        { tag: 'script', attrs: { id: 'portfolio-schema', type: 'application/ld+json' }, children: JSON.stringify(structuredData('en')).replace(/</g, '\\u003c') },
        ...(siteUrl ? [
          { tag: 'link', attrs: { rel: 'canonical', href: siteUrl } },
          { tag: 'meta', attrs: { property: 'og:url', content: siteUrl } },
        ] : []),
      ]
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${new URL('sitemap.xml', siteUrl).href}\n` : ''}` })
      if (siteUrl) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</loc></url></urlset>` })
    },
  }],
  base: './',
})
