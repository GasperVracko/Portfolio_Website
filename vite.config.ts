import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'
import en from './src/translations/en.json' with { type: 'json' }

// Search engines and link previews read the page before any script runs,
// so the title and description are written into index.html from the English texts.
const pageInfo: Plugin = {
  name: 'page-info',
  transformIndexHtml: () => [
    { tag: 'title', children: en.home.pageTitle, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'description', content: en.home.bio }, injectTo: 'head' },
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
