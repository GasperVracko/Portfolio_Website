<script lang="ts">
import type { Place } from '../composables/useWindowAnimation'
import type { Body } from './drawings/bodies'

/** What a window needs to know about the object it opens from. */
export interface DeskItem {
  place: () => Place
  focus: () => void
}
</script>

<script setup lang="ts">
// One object on the desk: a drawing lying at an angle, with its name underneath.
import { useTemplateRef } from 'vue'

const props = defineProps<{
  label: string
  tilt: number
  body: Body
  /** True while the object is a window. Its place on the desk is then empty. */
  lifted: boolean
}>()
const emit = defineEmits<{ open: [item: DeskItem] }>()

const button = useTemplateRef('button')
const drawing = useTemplateRef('drawing')

function place(): Place {
  const svg = drawing.value!.querySelector('svg')!
  const rect = svg.getBoundingClientRect()
  const matrix = new DOMMatrix(getComputedStyle(drawing.value!).transform)
  const angle = Math.atan2(matrix.b, matrix.a)
  const view = svg.viewBox.baseVal
  const unit = parseFloat(getComputedStyle(svg).width) / view.width
  const { x, y, width, height } = props.body
  // From the middle of the drawing to the middle of the object, turned with the drawing.
  const offsetX = (x + width / 2 - view.width / 2) * unit
  const offsetY = (y + height / 2 - view.height / 2) * unit
  return {
    x: rect.left + rect.width / 2 + offsetX * Math.cos(angle) - offsetY * Math.sin(angle),
    y: rect.top + rect.height / 2 + offsetX * Math.sin(angle) + offsetY * Math.cos(angle),
    width: width * unit,
    height: height * unit,
    tilt: (angle * 180) / Math.PI,
  }
}

const focus = () => button.value?.focus({ preventScroll: true })
</script>

<template>
  <button
    ref="button"
    class="group w-full text-[19px] leading-none font-semibold desk:absolute"
    aria-haspopup="dialog"
    @click="emit('open', { place, focus })"
  >
    <span
      ref="drawing"
      class="block transform-[rotate(var(--tilt))] transition-transform duration-[280ms] ease-[cubic-bezier(.2,.8,.3,1)] group-hover:transform-[translateY(-12px)_rotate(0deg)] group-focus-visible:transform-[translateY(-12px)_rotate(0deg)] motion-reduce:transition-none"
      :class="{ 'opacity-0': lifted }"
      :style="{ '--tilt': `${tilt}deg` }"
    >
      <slot />
    </span>
    <span class="mt-3 inline-block">{{ label }}</span>
  </button>
</template>
