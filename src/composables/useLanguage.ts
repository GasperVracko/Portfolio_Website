import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Language, TextKey, Texts } from '../translations'
import { remember } from './storage'

export function useLanguage() {
  const { t, tm, rt, locale } = useI18n()
  const otherLanguage = computed<Language>(() => (locale.value === 'en' ? 'sl' : 'en'))

  function switchLanguage() {
    locale.value = otherLanguage.value
    remember('lang', locale.value)
  }

  return {
    // vue-i18n accepts any key. This way a wrong one stops the build.
    t: t as (key: TextKey) => string,
    /** A whole section, for its lists. Its texts still have to go through `read`. */
    section: tm as <Name extends keyof Texts>(name: Name) => Texts[Name],
    /** Turns a text from a section into what the visitor sees, for example {'@'} into @. */
    read: rt as (text: string) => string,
    otherLanguage,
    switchLanguage,
  }
}
