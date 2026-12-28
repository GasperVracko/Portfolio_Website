<script setup lang="ts">
import { useLanguage } from '../../composables/useLanguage'

const { t } = useLanguage()
</script>

<template>
  <!-- The button is larger than the X, so it is easy to hit on a phone. -->
  <button
    data-close
    class="group z-3 flex size-11 items-center justify-center rounded-full focus-visible:-outline-offset-6 focus-visible:outline-current"
    :aria-label="t('buttons.close')"
    :title="t('buttons.close')"
  >
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      class="transition-transform duration-200 ease-[ease] group-hover:rotate-90 motion-reduce:transition-none"
    >
      <path d="M4 4L16 16M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
    </svg>
  </button>
</template>
