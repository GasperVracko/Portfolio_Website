import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Language, TextKey } from '../translations'
import { remember } from './storage'

export function useLanguage() {
  const { t, locale } = useI18n()
  const otherLanguage = computed<Language>(() => (locale.value === 'en' ? 'sl' : 'en'))

  function switchLanguage() {
    locale.value = otherLanguage.value
    remember('lang', locale.value)
  }

  return {
    // vue-i18n accepts any key. This way a wrong one stops the build.
    t: t as (key: TextKey) => string,
    otherLanguage,
    switchLanguage,
  }
}
