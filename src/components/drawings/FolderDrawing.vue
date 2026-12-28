<script setup lang="ts">
import { folderMarkScale } from './bodies'
import BranchMark from './BranchMark.vue'

defineProps<{
  /** Draws just the shadow, for the window that the folder turns into. It then fills any shape. */
  onlyShadow?: boolean
}>()
</script>

<template>
  <svg
    aria-hidden="true"
    :viewBox="onlyShadow ? '14 22 292 232' : '0 0 330 270'"
    :preserveAspectRatio="onlyShadow ? 'none' : undefined"
    class="block w-full"
  >
    <path d="M24 34H130L152 66H316V264H24Z" fill="var(--color-shadow)"/>
    <template v-if="!onlyShadow">
      <path d="M14 33.6Q14 22 25.6 22H113.3L136.6 56.8H294.4Q306 56.8 306 68.4V161.2H14Z" fill="var(--color-folder-back)"/>
      <rect x="28.6" y="69.0" width="262.8" height="92.8" rx="4.6" fill="var(--color-folder-paper)"/>
      <rect x="14" y="95.1" width="292" height="158.9" rx="11.6" fill="var(--color-folder-front)"/>
      <BranchMark :transform="`translate(160 174.5) scale(${folderMarkScale})`" />
    </template>
  </svg>
</template>
