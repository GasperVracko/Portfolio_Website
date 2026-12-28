<script setup lang="ts">
// One lined page of the notebook with its groups of skills. A line of text is as high as a line on the paper.
// Each text lies in a line that hides what sticks out at the sides, so SkillsWindow can write it in.
// The purple along the spine is the same as on the drawing, but never wider than a ring. On a wide screen the two pages share it.
import { useLanguage } from '../../composables/useLanguage'
import type { Texts } from '../../translations'
import type { Direction } from './notebookPages'
import ArrowDrawing from '../drawings/ArrowDrawing.vue'

defineProps<{
  groups: Texts['skills']['groups']
  /** Which arrows are at the bottom of the page. */
  arrows: Direction[]
}>()
defineEmits<{ turn: [direction: Direction] }>()

const { t, read } = useLanguage()
</script>

<template>
  <div
    class="overflow-clip bg-paper bg-[repeating-linear-gradient(transparent_0_34.5px,var(--color-paper-line)_34.5px_36px)] pt-9 pr-3 pb-[45px] pl-[52px] before:absolute before:inset-y-0 before:left-0 before:w-[min(6.1%,26px)] before:bg-plum wide:pr-[46px] wide:before:w-[13px]"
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

    <!-- As high as the last line, so it lies between two lines. The area you can tap is higher. -->
    <button
      v-for="direction in arrows"
      :key="direction"
      :data-turn="direction"
      class="link-effect absolute bottom-[9px] h-9 w-11 before:absolute before:inset-x-0 before:-top-2 before:bottom-0 [--grow:1.25] [--press:.85] text-paper-title focus-visible:-outline-offset-2 focus-visible:outline-current"
      :class="direction === 'next' ? 'right-2 wide:right-4' : 'left-11'"
      :aria-label="t(`buttons.${direction}Page`)"
      :title="t(`buttons.${direction}Page`)"
      @click="$emit('turn', direction)"
    >
      <ArrowDrawing class="m-auto size-7" :class="{ 'rotate-180': direction === 'previous' }" />
    </button>
  </div>
</template>
