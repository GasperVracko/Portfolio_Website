<script setup lang="ts">
defineProps<{
  /** Fills any shape, without the shadow. For the moment when the bubble grows into the chat. */
  stretched?: boolean
}>()
</script>

<template>
  <svg
    aria-hidden="true"
    :viewBox="stretched ? '66 56 260 214' : '54 44 286 244'"
    :preserveAspectRatio="stretched ? 'none' : undefined"
    class="block w-full"
    :class="{ 'h-full': stretched }"
  >
    <g v-if="!stretched" transform="translate(70 66)" fill="var(--color-shadow)">
      <path d="M34 0H226A34 34 0 0 1 260 34V146A34 34 0 0 1 226 180H78L34 214V180A34 34 0 0 1 0 146V34A34 34 0 0 1 34 0Z" transform="translate(10 10)"/>
    </g>
    <path d="M34 0H226A34 34 0 0 1 260 34V146A34 34 0 0 1 226 180H78L34 214V180A34 34 0 0 1 0 146V34A34 34 0 0 1 34 0Z" transform="translate(66 56)" fill="var(--color-plum)"/>
    <g fill="var(--color-on-plum)">
      <circle cx="148" cy="146" r="13"/>
      <circle cx="196" cy="146" r="13"/>
      <circle cx="244" cy="146" r="13"/>
    </g>
  </svg>
</template>
