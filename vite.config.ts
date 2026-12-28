import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'
import en from './src/translations/en.json' with { type: 'json' }

/** Where the site is online. A link preview only works with full addresses. */
const SITE = 'https://vracko.dev'
/** The picture people see when someone shares the site. It is in the public folder. */
const PREVIEW = { file: 'preview.png', width: 1200, height: 630 }

const { pageTitle, bio } = en.home
const linkPreview = {
  'og:type': 'website',
  'og:url': `${SITE}/`,
  'og:title': pageTitle,
  'og:description': bio,
  'og:image': `${SITE}/${PREVIEW.file}`,
  'og:image:width': `${PREVIEW.width}`,
  'og:image:height': `${PREVIEW.height}`,
  'og:image:alt': pageTitle,
}

// Search engines and link previews read the page before any script runs,
// so the title and description are written into index.html from the English texts.
const pageInfo: Plugin = {
  name: 'page-info',
  transformIndexHtml: () => [
    { tag: 'title', children: pageTitle, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'description', content: bio }, injectTo: 'head' },
    ...Object.entries(linkPreview).map(([property, content]) => ({
      tag: 'meta',
      attrs: { property, content },
      injectTo: 'head' as const,
    })),
    // Without this X shows the picture as a small square.
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' },
  ],
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), pageInfo],
  // Leaves out the parts of vue-i18n the site does not use, so visitors download less.
  define: {
    __VUE_I18N_LEGACY_API__: false,
    __VUE_I18N_FULL_INSTALL__: false,
  },
})
