import '@fontsource/familjen-grotesk/latin-400.css'
import '@fontsource/familjen-grotesk/latin-ext-400.css'
import '@fontsource/familjen-grotesk/latin-600.css'
import '@fontsource/familjen-grotesk/latin-ext-600.css'
import '@fontsource/patrick-hand/latin-400.css'
import '@fontsource/patrick-hand/latin-ext-400.css'
import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import { i18n, projectIds } from './translations'

createApp(App).use(i18n).mount('#app')

// Whether the visitor uses a mouse or finger, or moves around with Tab. The frame around the focused button follows this.
const page = document.documentElement
window.addEventListener('pointerdown', () => page.toggleAttribute('data-pointer', true), true)
window.addEventListener('keydown', (e) => e.key === 'Tab' && page.removeAttribute('data-pointer'), true)

// Browsers load a font when it is first used. For the notebook that would be in the middle of its animation.
document.fonts.load('1em "Patrick Hand"', 'aš')

// The same for the screenshots, so a project sheet does not rise out of the folder without its picture.
for (const id of projectIds) {
  const screenshot = i18n.global.t(`projects.items.${id}.screenshot`)
  if (screenshot) new Image().src = screenshot
}
