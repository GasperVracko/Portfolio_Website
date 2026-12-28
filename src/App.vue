<script setup lang="ts">
import { nextTick, shallowRef } from 'vue'
import DeskObject, { type DeskItem } from './components/DeskObject.vue'
import LanguageSwitch from './components/LanguageSwitch.vue'
import ThemeSwitch from './components/ThemeSwitch.vue'
import { useLanguage } from './composables/useLanguage'
import { things, type Thing } from './desk'

const { t } = useLanguage()
const open = shallowRef<{ thing: Thing; item: DeskItem } | null>(null)

function onOpen(thing: Thing, item: DeskItem) {
  if (thing.window) open.value = { thing, item }
}

async function onClosed() {
  const item = open.value?.item
  open.value = null
  // The desk can take the focus again once it is no longer inert.
  await nextTick()
  item?.focus()
}
</script>

<template>
  <div class="relative min-h-svh overflow-hidden bg-page font-sans text-ink antialiased">
    <main
      :inert="open !== null"
      class="relative mx-auto min-h-svh max-w-[1440px] px-[clamp(20px,5vw,72px)] pt-[clamp(24px,4.4vw,64px)] pb-10 desk:min-h-[max(100svh,600px)]"
    >
      <header class="relative desk:static">
        <div
          class="desk:absolute desk:top-[49%] desk:left-1/2 desk:w-[clamp(360px,32vw,470px)] desk:-translate-1/2 desk:text-center"
        >
          <h1
            class="text-[clamp(28px,10vw,36px)] leading-[1.05] font-semibold tracking-[-0.015em] desk:flex desk:justify-center desk:text-[clamp(48px,5.2vw,76px)] desk:whitespace-nowrap"
          >
            {{ t('home.name') }}
          </h1>
          <p class="mt-2.5 text-[20px] leading-[1.4] text-ink-soft">{{ t('home.role') }}</p>
          <p class="mt-3.5 text-[17px] leading-[1.55] desk:mt-5 desk:text-[18px] desk:text-balance">
            {{ t('home.bio') }}
          </p>
        </div>

        <div
          class="absolute -top-1.5 -right-2.5 flex flex-row-reverse desk:top-[clamp(10px,1.6vw,22px)] desk:right-[clamp(10px,1.6vw,24px)] desk:flex-col"
        >
          <ThemeSwitch />
          <LanguageSwitch />
        </div>
      </header>

      <div class="grid grid-cols-2 items-end gap-5 pt-5 desk:block desk:p-0">
        <DeskObject
          v-for="thing in things"
          :key="thing.name"
          :label="t(`${thing.name}.title`)"
          :tilt="thing.tilt"
          :body="thing.body"
          :lifted="open?.thing === thing"
          :class="thing.place"
          @open="onOpen(thing, $event)"
        >
          <component :is="thing.drawing" :class="thing.drawingClass" />
        </DeskObject>
      </div>
    </main>

    <component :is="open.thing.window" v-if="open" :item="open.item" @closed="onClosed" />
  </div>
</template>
