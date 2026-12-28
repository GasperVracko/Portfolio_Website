<script setup lang="ts">
// One lined page of the notebook with its groups of skills. A line of text is as high as a line on the paper.
import { useLanguage } from '../../composables/useLanguage'
import type { Texts } from '../../translations'

defineProps<{ groups: Texts['skills']['leftPage'] }>()

const { read } = useLanguage()
</script>

<template>
  <div
    class="bg-paper bg-[repeating-linear-gradient(transparent_0_34.5px,var(--color-paper-line)_34.5px_36px)] py-9 pr-[46px] pl-[52px]"
  >
    <section v-for="(group, i) in groups" :key="i" class="not-first:mt-9">
      <h3 data-line class="text-[31px] leading-9">{{ read(group.title) }}</h3>
      <ul>
        <li v-for="(line, j) in group.lines" :key="j" data-line>{{ read(line) }}</li>
      </ul>
    </section>
    <slot />
  </div>
</template>
