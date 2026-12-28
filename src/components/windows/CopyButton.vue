<script setup lang="ts">
// Copies a text. For visitors whose browser does nothing when they click an email link.
import { ref } from 'vue'
import { useLanguage } from '../../composables/useLanguage'

const props = defineProps<{ text: string }>()

const { t } = useLanguage()

/** How long the tick shows after copying, in milliseconds. */
const TICK_SHOWS = 2000

const copied = ref(false)
let tickGoes = 0

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text)
  } catch {
    // Browsers allow copying only on https and localhost. Without a tick the visitor sees it did not work.
    return
  }
  copied.value = true
  clearTimeout(tickGoes)
  tickGoes = window.setTimeout(() => (copied.value = false), TICK_SHOWS)
}
</script>

<template>
  <!-- The button is larger than the icon, so it is easy to hit on a phone. The negative margins keep the message small. -->
  <span>
    <button
      class="link-effect -my-3 -mr-3 -ml-1 inline-flex size-11 items-center justify-center rounded-full align-middle focus-visible:-outline-offset-6"
      :aria-label="t('buttons.copyEmail')"
      :title="t('buttons.copyEmail')"
      @click="copy"
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path v-if="copied" d="M4 10.5L8.2 14.7L16 6" />
        <template v-else>
          <rect x="7" y="7" width="10" height="10" rx="2.2" />
          <path d="M13 4.2V4A1.8 1.8 0 0 0 11.2 3H5A2 2 0 0 0 3 5V11.2A1.8 1.8 0 0 0 4 13H4.2" />
        </template>
      </svg>
    </button>
    <span role="status" class="sr-only">{{ copied ? t('buttons.copied') : '' }}</span>
  </span>
</template>
