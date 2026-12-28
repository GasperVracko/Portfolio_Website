<script setup lang="ts">
defineProps<{
  /** With the shadow it has on the desk. Without this, it has the shadow for the open notebook. */
  onDesk?: boolean
}>()
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 24 190">
    <rect x="7" y="8" width="16" height="174" rx="3" :fill="onDesk ? 'var(--color-shadow)' : 'var(--color-paper-line)'"/>
    <path d="M0 16A8 8 0 0 1 16 16V152L8 180L0 152Z" fill="var(--color-yellow)"/>
    <path d="M5 169L8 180L11 169Z" fill="var(--color-paper-ink)"/>
    <path d="M0 16A8 8 0 0 1 16 16V30H0Z" fill="var(--color-red)"/>
  </svg>
</template>
