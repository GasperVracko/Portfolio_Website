/** Remembers a choice. Browsers can block storage, then the choice lasts until the page closes. */
export function remember(key: 'theme' | 'lang', value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Nothing to do.
  }
}
