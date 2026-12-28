import { ref } from 'vue'
import { remember } from './storage'

// index.html has already picked the theme for this visit.
const isDark = ref(document.documentElement.classList.contains('dark'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  remember('theme', isDark.value ? 'dark' : 'light')
}

export function useTheme() {
  return { isDark, toggleTheme }
}
