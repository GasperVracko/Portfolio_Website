<script setup lang="ts">
// One project on a large sheet of paper with everything on it.
import { computed, type Component } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { ProjectId, Texts } from '../../translations'
import BlackjackDrawing from '../drawings/BlackjackDrawing.vue'

const props = defineProps<{
  projectId: ProjectId
  /** True when two sheets lie next to each other. The text then goes in one column. */
  halfWidth: boolean
}>()

const drawings: Record<ProjectId, Component> = { blackjack: BlackjackDrawing }

const { t } = useLanguage()
/** One of the texts of this project. */
const text = (name: keyof Texts['projects']['items'][ProjectId]) => t(`projects.items.${props.projectId}.${name}`)

const links = computed(() => [
  { label: t('projects.tryIt'), url: text('tryItLink') },
  { label: t('projects.code'), url: text('codeLink') },
])
</script>

<template>
  <article data-sheet class="bg-paper px-3 pt-3 pb-6 wide:px-5 wide:pt-5 wide:pb-[30px]">
    <div class="aspect-[16/8.4]" :class="{ 'wide:aspect-[16/11]': halfWidth }">
      <img v-if="text('screenshot')" :src="text('screenshot')" :alt="text('title')" class="size-full object-cover" />
      <component :is="drawings[projectId]" v-else class="size-full" />
    </div>
    <div
      class="px-1.5 pt-4 wide:px-2 wide:pt-[22px]"
      :class="{ 'wide:flex wide:items-start wide:justify-between wide:gap-7': !halfWidth }"
    >
      <div class="min-w-0">
        <h3 class="text-[30px] leading-[1.15] font-semibold">{{ text('title') }}</h3>
        <p class="mt-1.5 text-[18px]">{{ text('about') }}</p>
        <p class="mt-2 text-paper-ink-soft">{{ text('learned') }}</p>
      </div>
      <p class="mt-4 flex flex-none gap-6 font-semibold" :class="halfWidth ? 'wide:mt-[18px]' : 'wide:mt-[9px]'">
        <a
          v-for="{ label, url } in links"
          :key="label"
          :href="url || undefined"
          class="underline decoration-1 underline-offset-5"
        >
          {{ label }}
        </a>
      </p>
    </div>
  </article>
</template>
