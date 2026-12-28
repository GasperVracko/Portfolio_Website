<script setup lang="ts">
defineProps<{
  /** Draws just this part, for the window that the bubble turns into. The shadow then fills any shape. */
  only?: 'shadow' | 'dots'
}>()

const viewBoxes = { all: '54 44 286 244', shadow: '66 56 260 180', dots: '135 133 122 26' }
</script>

<template>
  <svg
    aria-hidden="true"
    :viewBox="viewBoxes[only ?? 'all']"
    :preserveAspectRatio="only === 'shadow' ? 'none' : undefined"
    class="block w-full"
  >
    <g v-if="only !== 'dots'" transform="translate(70 66)" fill="var(--color-shadow)">
      <path d="M34 0H226A34 34 0 0 1 260 34V146A34 34 0 0 1 226 180H78L34 214V180A34 34 0 0 1 0 146V34A34 34 0 0 1 34 0Z" transform="translate(10 10)"/>
    </g>
    <path v-if="!only" d="M34 0H226A34 34 0 0 1 260 34V146A34 34 0 0 1 226 180H78L34 214V180A34 34 0 0 1 0 146V34A34 34 0 0 1 34 0Z" transform="translate(66 56)" fill="var(--color-plum)"/>
    <g v-if="only !== 'shadow'" fill="var(--color-on-plum)">
      <circle cx="148" cy="146" r="13"/>
      <circle cx="196" cy="146" r="13"/>
      <circle cx="244" cy="146" r="13"/>
    </g>
  </svg>
</template>
