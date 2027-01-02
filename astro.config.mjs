import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://amrf.dev',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404') && !page.endsWith('/404.html'),
      serialize(item) {
        item.url = item.url.replace(/\/index\.html$/, '/').replace(/\.html$/, '')
        return item
      },
    }),
  ],
})
