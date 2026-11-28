import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { content, profile } from './src/data/portfolio.ts'

const meta = content.en.meta
const socialImage = profile.siteUrl ? new URL('social-preview-en.png', `${profile.siteUrl.replace(/\/$/, '')}/`).href : './social-preview-en.png'

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-metadata',
    transformIndexHtml() {
      return [
        { tag: 'title', children: meta.title },
        { tag: 'meta', attrs: { name: 'description', content: meta.description } },
        ...Object.entries({ type: 'website', title: meta.title, description: meta.description, locale: meta.locale, image: socialImage, 'image:width': '1200', 'image:height': '630', 'image:alt': meta.imageAlt }).map(([key, value]) => ({ tag: 'meta', attrs: { property: `og:${key}`, content: value } })),
        ...Object.entries({ card: 'summary_large_image', title: meta.title, description: meta.description, image: socialImage, 'image:alt': meta.imageAlt }).map(([key, value]) => ({ tag: 'meta', attrs: { name: `twitter:${key}`, content: value } })),
      ]
    },
  }],
  base: './',
})
