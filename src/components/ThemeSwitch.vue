<script setup lang="ts">
import { computed, ref } from 'vue'
import { remember } from '../composables/storage'
import { useLanguage } from '../composables/useLanguage'

const { t } = useLanguage()

const SUN_RAYS = 8

// index.html has already picked the theme for this visit.
const isDark = ref(document.documentElement.classList.contains('dark'))
const label = computed(() => t(isDark.value ? 'buttons.toLight' : 'buttons.toDark'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  remember('theme', isDark.value ? 'dark' : 'light')
}
</script>

<template>
  <button class="group flex size-12 items-center justify-center" :aria-label="label" :title="label" @click="toggleTheme">
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      class="transition-transform duration-250 ease-[ease] group-hover:rotate-[-18deg] motion-reduce:transition-none"
    >
      <template v-if="isDark">
        <circle cx="14" cy="14" r="5.5" fill="var(--color-yellow)" />
        <g stroke="var(--color-yellow)" stroke-width="2.4" stroke-linecap="round">
          <path v-for="ray in SUN_RAYS" :key="ray" d="M14 2.5V5.5" :transform="`rotate(${(360 / SUN_RAYS) * ray} 14 14)`" />
        </g>
      </template>
      <path v-else d="M23.5 17.2A10.2 10.2 0 0 1 10.8 4.5A10.2 10.2 0 1 0 23.5 17.2Z" fill="var(--color-ink)" />
    </svg>
  </button>
</template>
