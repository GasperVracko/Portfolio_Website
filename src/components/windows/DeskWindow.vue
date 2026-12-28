<script setup lang="ts">
// What all windows share: the dimmed desk, the flight from the object and back, closing and keyboard focus.
// Classes set on this component go to the window itself. Its size comes from there.
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { useWindowAnimation, type WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string; item: DeskItem; steps: WindowSteps }>()
const emit = defineEmits<{ closing: []; closed: [] }>()
defineSlots<{ default(props: { close: () => void }): unknown }>()

const windowElement = useTemplateRef('windowElement')
const veil = useTemplateRef('veil')
const { play, playBackwards } = useWindowAnimation()
let leaving = false

async function close() {
  if (leaving) return
  leaving = true
  emit('closing')
  await playBackwards(windowElement.value!, props.item.place())
  emit('closed')
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
    return
  }
  if (e.key !== 'Tab') return
  // Keep the focus inside the window.
  const all = Array.from(windowElement.value!.querySelectorAll<HTMLElement>('button, a[href]'))
  const stops = all.filter((el) => el.offsetParent && !el.closest('[inert]'))
  const at = stops.indexOf(document.activeElement as HTMLElement)
  const next = e.shiftKey ? at - 1 : at + 1
  if (at === -1 || next < 0 || next >= stops.length) {
    e.preventDefault()
    stops.at(e.shiftKey ? -1 : 0)?.focus()
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKey)
  document.documentElement.style.overflow = 'hidden'
  windowElement.value!.querySelector<HTMLElement>('[data-close]')?.focus({ preventScroll: true })
  play(windowElement.value!, veil.value!, props.item.place(), props.steps)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div role="dialog" aria-modal="true" :aria-label="label" class="fixed inset-0 z-2 font-sans text-ink antialiased">
    <div ref="veil" aria-hidden="true" class="absolute inset-0 bg-veil"></div>
    <div
      class="absolute inset-0 flex overflow-x-hidden overflow-y-auto px-3.5 py-5 text-[17px] leading-[1.45] wide:p-6"
      @click.self="close"
    >
      <!-- will-change: without it the browser draws the window again at every size it has on the way, and that lags on phones. -->
      <div ref="windowElement" v-bind="$attrs" class="relative m-auto flex-none will-change-transform">
        <slot :close="close" />
      </div>
    </div>
  </div>
</template>
