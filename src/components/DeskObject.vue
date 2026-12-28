<script setup lang="ts">
// One object on the desk: a drawing lying at an angle, with its name underneath.
defineProps<{ label: string; tilt: number }>()
</script>

<template>
  <button class="group w-full leading-none font-semibold desk:absolute text-[19px]" aria-haspopup="dialog">
    <span
      class="block transform-[rotate(var(--tilt))] transition-transform duration-[280ms] ease-[cubic-bezier(.2,.8,.3,1)] group-hover:transform-[translateY(-12px)_rotate(0deg)] group-focus-visible:transform-[translateY(-12px)_rotate(0deg)] motion-reduce:transition-none"
      :style="{ '--tilt': `${tilt}deg` }"
    >
      <slot />
    </span>
    <span class="mt-3 inline-block">{{ label }}</span>
  </button>
</template>
