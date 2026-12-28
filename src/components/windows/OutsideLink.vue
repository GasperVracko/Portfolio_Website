<script setup lang="ts">
// A link to another website, with an arrow that says so.
import ArrowDrawing from '../drawings/ArrowDrawing.vue'

defineProps<{ label: string; url: string }>()
</script>

<template>
  <a :href="url" target="_blank" class="link-effect">
    <span class="underline">{{ label }}</span>
    <ArrowDrawing class="ml-1 inline size-[.88em] -rotate-45 align-[-0.15em]" />
  </a>
</template>
