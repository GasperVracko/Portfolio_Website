// Everything the site says is in en.json and sl.json. This file connects them to the app through vue-i18n.
import { watchEffect } from 'vue'
import { createI18n } from 'vue-i18n'
import en from './en.json'
import sl from './sl.json'

/** The English file sets which texts there must be. One missing in Slovene stops the build. */
export type Texts = typeof en
export type Language = 'en' | 'sl'

export type ProjectId = keyof Texts['projects']['items']

/** In the order they are written in the English file. */
export const projectIds = Object.keys(en.projects.items) as ProjectId[]

/** The path to every single text, such as 'home.role' or 'buttons.close'. Lists are left out. */
type PathsIn<T> = {
  [K in keyof T & string]: T[K] extends string ? K : T[K] extends unknown[] ? never : `${K}.${PathsIn<T[K]>}`
}[keyof T & string]

export type TextKey = PathsIn<Texts>

export const i18n = createI18n<[Texts], Language, false>({
  legacy: false,
  // index.html has already picked the language for this visit.
  locale: document.documentElement.lang === 'sl' ? 'sl' : 'en',
  messages: { en, sl },
})

const { t, locale } = i18n.global

watchEffect(() => {
  document.documentElement.lang = locale.value
  document.title = t('home.pageTitle')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('home.bio'))
})
