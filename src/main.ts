import '@fontsource/familjen-grotesk/latin-400.css'
import '@fontsource/familjen-grotesk/latin-ext-400.css'
import '@fontsource/familjen-grotesk/latin-600.css'
import '@fontsource/familjen-grotesk/latin-ext-600.css'
import '@fontsource/patrick-hand/latin-400.css'
import '@fontsource/patrick-hand/latin-ext-400.css'
import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import { i18n } from './translations'

createApp(App).use(i18n).mount('#app')

// Browsers load a font when it is first used. For the notebook that would be in the middle of its animation.
document.fonts.load('1em "Patrick Hand"', 'aš')
