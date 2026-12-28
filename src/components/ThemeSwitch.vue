<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { useTheme } from '../composables/useTheme'
import { labels } from '../content'

const { t } = useLanguage()
const { isDark, toggleTheme } = useTheme()
const label = computed(() => t(isDark.value ? labels.toLight : labels.toDark))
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
        <circle cx="14" cy="14" r="5.5" fill="var(--gold)" />
        <g stroke="var(--gold)" stroke-width="2.4" stroke-linecap="round">
          <path v-for="i in 8" :key="i" d="M14 2.5V5.5" :transform="`rotate(${(i - 1) * 45} 14 14)`" />
        </g>
      </template>
      <path v-else d="M23.5 17.2A10.2 10.2 0 0 1 10.8 4.5A10.2 10.2 0 1 0 23.5 17.2Z" fill="var(--ink)" />
    </svg>
  </button>
</template>
