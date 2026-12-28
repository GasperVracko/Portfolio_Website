import { computed, ref, watchEffect } from 'vue'
import { person, type Lang, type Text } from '../content'
import { remember } from './storage'

// index.html has already picked the language for this visit.
const lang = ref<Lang>(document.documentElement.lang === 'sl' ? 'sl' : 'en')
const otherLang = computed<Lang>(() => (lang.value === 'en' ? 'sl' : 'en'))

/** The text in the current language. */
function t(text: Text) {
  return typeof text === 'string' ? text : text[lang.value]
}

function switchLanguage() {
  lang.value = otherLang.value
  remember('lang', lang.value)
}

watchEffect(() => {
  document.documentElement.lang = lang.value
  document.title = `${t(person.name)}, ${t(person.role)}`
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(person.bio))
})

export function useLanguage() {
  return { lang, otherLang, t, switchLanguage }
}
