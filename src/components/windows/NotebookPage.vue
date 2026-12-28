<script setup lang="ts">
// One lined page of the notebook with its groups of skills. A line of text is as high as a line on the paper.
// Each text lies in a line that hides what sticks out at the sides, so SkillsWindow can write it in.
// The purple along the spine is the same as on the drawing. On a wide screen the two pages share it.
import { useLanguage } from '../../composables/useLanguage'
import type { Texts } from '../../translations'

defineProps<{ groups: Texts['skills']['leftPage'] }>()

const { read } = useLanguage()
</script>

<template>
  <div
    class="relative overflow-clip bg-paper bg-[repeating-linear-gradient(transparent_0_34.5px,var(--color-paper-line)_34.5px_36px)] py-9 pr-[46px] pl-[52px] before:absolute before:inset-y-0 before:left-0 before:w-[6.1%] before:bg-plum wide:before:w-[13px]"
  >
    <section v-for="(group, i) in groups" :key="i" class="not-first:mt-9">
      <h3 data-line class="overflow-x-clip text-[28px] leading-9 text-paper-title uppercase">
        <span class="block">{{ read(group.title) }}</span>
      </h3>
      <ul>
        <li v-for="(line, j) in group.lines" :key="j" data-line class="overflow-x-clip">
          <span class="block">{{ read(line) }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
