<script setup lang="ts">
defineProps<{
  /** Lying across, next to the open notebook. Without this, it lies on the notebook as on the desk. */
  aside?: boolean
}>()

const OUTLINE = 'M0 16A8 8 0 0 1 16 16V152L8 180L0 152Z'
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 24 190">
    <!-- The pencil is turned by 84 degrees aside and by 28 on the notebook. Turned like that, both shadows fall to the right and down. -->
    <path v-if="aside" :d="OUTLINE" transform="translate(6 -5)" fill="var(--color-shadow)"/>
    <!-- On paper, where the shadow of the dark desk would be a black stripe. -->
    <path v-else :d="OUTLINE" transform="translate(7.4 2.3)" fill="var(--color-paper-line)"/>
    <path :d="OUTLINE" fill="var(--color-yellow)"/>
    <path d="M5 169L8 180L11 169Z" fill="var(--color-paper-ink)"/>
    <path d="M0 16A8 8 0 0 1 16 16V30H0Z" fill="var(--color-red)"/>
  </svg>
</template>
