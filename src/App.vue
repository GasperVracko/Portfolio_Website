<script setup lang="ts">
import DeskObject from './components/DeskObject.vue'
import LanguageSwitch from './components/LanguageSwitch.vue'
import ThemeSwitch from './components/ThemeSwitch.vue'
import BubbleDrawing from './components/drawings/BubbleDrawing.vue'
import FolderDrawing from './components/drawings/FolderDrawing.vue'
import NotebookDrawing from './components/drawings/NotebookDrawing.vue'
import PhoneDrawing from './components/drawings/PhoneDrawing.vue'
import { useLanguage } from './composables/useLanguage'
import { labels, person } from './content'

const { t } = useLanguage()
</script>

<template>
  <div class="relative min-h-svh overflow-hidden bg-bg font-sans text-ink antialiased">
    <main
      class="relative mx-auto min-h-svh max-w-[1440px] px-[clamp(20px,5vw,72px)] pt-[clamp(24px,4.4vw,64px)] pb-10 desk:min-h-[max(100svh,600px)]"
    >
      <header class="relative desk:static">
        <div
          class="desk:absolute desk:top-[49%] desk:left-1/2 desk:w-[clamp(360px,32vw,470px)] desk:-translate-1/2 desk:text-center"
        >
          <h1
            class="text-[clamp(28px,10vw,36px)] leading-[1.05] font-semibold tracking-[-0.015em] desk:flex desk:justify-center desk:text-[clamp(48px,5.2vw,76px)] desk:whitespace-nowrap"
          >
            {{ t(person.name) }}
          </h1>
          <p class="mt-2.5 text-[20px] leading-[1.4] text-soft">{{ t(person.role) }}</p>
          <p class="mt-3.5 text-[17px] leading-[1.55] desk:mt-5 desk:text-[18px] desk:text-balance">
            {{ t(person.bio) }}
          </p>
        </div>

        <div
          class="absolute -top-1.5 -right-2.5 flex flex-row-reverse desk:top-[clamp(10px,1.6vw,22px)] desk:right-[clamp(10px,1.6vw,24px)] desk:flex-col"
        >
          <ThemeSwitch />
          <LanguageSwitch />
        </div>
      </header>

      <!-- On a wide screen each object has its own place. The vh part keeps them apart in low windows. -->
      <div class="grid grid-cols-2 items-end gap-5 pt-5 desk:block desk:p-0">
        <DeskObject :label="t(labels.work)" :tilt="-7" class="desk:top-[5%] desk:left-[8%] desk:w-[min(13.5%,24vh)]">
          <PhoneDrawing class="mx-auto max-desk:w-[88%]" />
        </DeskObject>
        <DeskObject :label="t(labels.projects)" :tilt="4" class="desk:bottom-[5%] desk:left-[15%] desk:w-[min(20%,35.5vh)]">
          <FolderDrawing />
        </DeskObject>
        <DeskObject :label="t(labels.skills)" :tilt="5" class="desk:top-[5%] desk:right-[8%] desk:w-[min(16%,28.5vh)]">
          <NotebookDrawing />
        </DeskObject>
        <DeskObject :label="t(labels.contact)" :tilt="-4" class="desk:right-[16%] desk:bottom-[6%] desk:w-[min(17%,30vh)]">
          <BubbleDrawing />
        </DeskObject>
      </div>
    </main>
  </div>
</template>
