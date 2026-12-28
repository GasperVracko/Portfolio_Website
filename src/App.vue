<script setup lang="ts">
import { nextTick, shallowRef } from 'vue'
import DeskObject, { type DeskItem } from './components/DeskObject.vue'
import LanguageSwitch from './components/LanguageSwitch.vue'
import NameCard from './components/NameCard.vue'
import ThemeSwitch from './components/ThemeSwitch.vue'
import { useLanguage } from './composables/useLanguage'
import { things, type Thing } from './desk'

const { t } = useLanguage()
const open = shallowRef<{ thing: Thing; item: DeskItem } | null>(null)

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
      class="relative mx-auto min-h-svh max-w-[1440px] px-[clamp(20px,5vw,72px)] pt-3 desk:pt-[clamp(24px,4.4vw,64px)] pb-10 desk:min-h-[max(100svh,700px)] wide:min-h-[max(100svh,660px)]"
    >
      <header>
        <div
          class="-mt-1.5 -mr-2.5 flex flex-row-reverse desk:absolute desk:top-[clamp(10px,1.6vw,22px)] desk:right-[clamp(10px,1.6vw,24px)] desk:m-0 desk:flex-col"
        >
          <ThemeSwitch />
          <LanguageSwitch />
        </div>
        <NameCard class="desk:absolute desk:top-[49%] desk:left-1/2 desk:w-[clamp(330px,37vw,533px)] desk:-translate-1/2 wide:top-[43%]" />
      </header>

      <div class="mx-auto grid max-w-[430px] grid-cols-2 items-end gap-5 pt-5 desk:block desk:max-w-none">
        <DeskObject
          v-for="thing in things"
          :key="thing.name"
          :label="t(`${thing.name}.title`)"
          :tilt="thing.tilt"
          :body="thing.body"
          :lifted="open?.thing === thing"
          :class="thing.place"
          @open="open = { thing, item: $event }"
        >
          <component :is="thing.drawing" :class="thing.drawingClass" />
        </DeskObject>
      </div>
    </main>

    <component :is="open.thing.window" v-if="open" :item="open.item" @closed="onClosed" />
  </div>
</template>
