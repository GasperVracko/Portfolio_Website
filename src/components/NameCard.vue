<script setup lang="ts">
// The card in the middle of the desk: the name on the front, more about the owner on the back.
// Both sides lie in the same place, so the card is always as high as the longer one.
// Sizes in cqw follow the width of the card.
import { nextTick, ref, useTemplateRef } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import ArrowDrawing from './drawings/ArrowDrawing.vue'

const { t } = useLanguage()

const SIDES = ['front', 'back'] as const
const shown = ref<(typeof SIDES)[number]>('front')
const card = useTemplateRef('card')

async function turn() {
  shown.value = shown.value === 'front' ? 'back' : 'front'
  // The side that is now hidden is inert and loses the focus, so it moves to the button on the other side.
  await nextTick()
  card.value?.querySelector<HTMLElement>(':scope > :not([inert]) button')?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="@container perspective-[1600px]">
    <div
      ref="card"
      class="grid grid-cols-1 transition-transform duration-600 ease-[cubic-bezier(.45,.05,.3,1)] transform-3d motion-reduce:transition-none"
      :class="{ 'rotate-y-180': shown === 'back' }"
    >
      <div
        v-for="side in SIDES"
        :key="side"
        :inert="side !== shown"
        class="relative flex flex-col items-center rounded-[10px] bg-paper px-[6cqw] pt-[6cqw] pb-1.5 text-paper-ink shadow-[8px_8px_0_var(--color-shadow)] backface-hidden [grid-area:1/1]"
        :class="{ 'rotate-y-180': side === 'back' }"
      >
        <div v-if="side === 'front'" class="my-auto text-center">
          <h1 class="text-[13.8cqw] leading-[1.05] font-semibold tracking-[-0.015em] whitespace-nowrap">{{ t('home.name') }}</h1>
          <p class="mt-2 text-[20px] leading-[1.4] text-paper-ink-soft">{{ t('home.role') }}</p>
          <p class="mt-3.5 text-[clamp(16px,3.4cqw,18px)] leading-[1.55] text-balance">{{ t('home.bio') }}</p>
        </div>
        <div v-else class="my-auto space-y-2.5 text-[clamp(15px,3.2cqw,17px)] leading-normal text-pretty">
          <p>{{ t('home.freeTime') }}</p>
          <p>{{ t('home.breaks') }}</p>
        </div>

        <!-- The button covers the whole card, so a click anywhere turns it. -->
        <button
          class="group h-11 px-4 text-[14px] font-semibold text-paper-title before:absolute before:inset-0 focus-visible:-outline-offset-4 focus-visible:outline-current"
          @click="turn"
        >
          <!-- The effect is on what is in the button. On the button itself it would move the part that covers the card. -->
          <span class="link-effect">
            {{ t('buttons.turnCard') }}
            <ArrowDrawing class="ml-1 inline align-[-0.2em]" />
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
