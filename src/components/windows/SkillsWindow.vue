<script setup lang="ts">
// The notebook. Its page flips over and the skills are written in line by line.
import { computed } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import NotebookDrawing from '../drawings/NotebookDrawing.vue'
import PencilDrawing from '../drawings/PencilDrawing.vue'
import CloseButton from './CloseButton.vue'
import DeskWindow from './DeskWindow.vue'
import NotebookPage from './NotebookPage.vue'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t, section } = useLanguage()
const skills = computed(() => section('skills'))

// In the units of the drawing, which is as high as the notebook.
const RINGS = 13
const FIRST_RING = 40
const NEXT_RING = 42

const PAGE_APPEARS = { at: 380, duration: 260 }
const PAGE_FLIPS = { at: 420, duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)' }
const RIGHT_COVER_APPEARS = { at: 440, duration: 160 }
const LEFT_COVER_OPENS = { at: 660, duration: 320 }
const RINGS_APPEAR = { at: 620, duration: 160 }
const LEFT_PAGE_WRITES = { at: 860, duration: 260, gap: 85, easing: 'linear' }
const RIGHT_PAGE_WRITES = { ...LEFT_PAGE_WRITES, at: 1080 }

const steps: WindowSteps = ({ step, stepEach, find, findAll, narrow }) => {
  const hidden = { opacity: 0 }
  const visible = { opacity: 1 }
  step(find('[data-right-cover]'), hidden, visible, RIGHT_COVER_APPEARS)

  // On a phone the pages lie one below the other, so there is nothing to flip.
  if (narrow) {
    step(find('[data-leaf]'), hidden, visible, PAGE_APPEARS)
  } else {
    step(find('[data-leaf]'), { transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }, PAGE_FLIPS)
    step(find('[data-left-cover]'), { opacity: 0, transform: 'scaleX(0)' }, { opacity: 1, transform: 'scaleX(1)' }, LEFT_COVER_OPENS)
    step(find('[data-rings]'), hidden, visible, RINGS_APPEAR)
  }

  // The lines are uncovered from left to right, with some room for letters that reach over the edge.
  const unwritten = { clipPath: 'inset(-10% 100% -10% 0)' }
  const written = { clipPath: 'inset(-10% -4% -10% 0)' }
  stepEach(findAll('[data-left-page] [data-line]'), unwritten, written, LEFT_PAGE_WRITES)
  stepEach(findAll('[data-right-page] [data-line]'), unwritten, written, RIGHT_PAGE_WRITES)
}
</script>

<template>
  <DeskWindow
    v-slot="{ close }"
    :label="t('skills.title')"
    :item="item"
    :steps="steps"
    class="w-[calc(100%-18px)] font-hand text-[22px] leading-9 text-paper-ink wide:h-[585px] wide:max-w-[880px] wide:text-[24px] wide:perspective-[2200px]"
    @closed="$emit('closed')"
  >
    <h2 class="sr-only">{{ t('skills.title') }}</h2>

    <div
      data-left-cover
      class="absolute -inset-y-[9px] -left-[9px] hidden w-[calc(50%+9px)] origin-right rounded-l-xl bg-plum wide:block"
    ></div>
    <div
      data-right-cover
      class="absolute -inset-[9px] rounded-xl bg-plum wide:left-auto wide:w-[calc(50%+9px)] wide:rounded-l-none"
    ></div>

    <!-- The page that flips: the drawing from the desk on the front, the left page on the back. -->
    <div
      data-leaf
      class="relative z-1 wide:absolute wide:top-0 wide:left-1/2 wide:h-full wide:w-1/2 wide:origin-left wide:-rotate-y-180 wide:transform-3d"
    >
      <!-- Larger than the page, because the drawing has room for the shadow around the notebook. -->
      <div class="absolute -top-[8.9px] -left-[17.8px] hidden w-[490.5px] backface-hidden wide:block">
        <NotebookDrawing />
      </div>
      <NotebookPage
        data-left-page
        :groups="skills.leftPage"
        class="wide:absolute wide:inset-0 wide:rotate-y-180 wide:backface-hidden"
      />
    </div>

    <NotebookPage
      data-right-page
      data-anchor
      :groups="skills.rightPage"
      class="relative pb-[216px] wide:absolute wide:top-0 wide:left-1/2 wide:h-full wide:w-1/2"
    >
      <PencilDrawing class="absolute right-16 bottom-[34px] w-6 rotate-24" />
    </NotebookPage>

    <div data-rings class="absolute inset-y-0 left-1/2 z-2 -ml-[22px] hidden w-11 wide:block">
      <svg aria-hidden="true" class="block size-full" viewBox="0 0 44 585" preserveAspectRatio="none">
        <g v-for="ring in RINGS" :key="ring" :transform="`translate(0 ${FIRST_RING + (ring - 1) * NEXT_RING})`">
          <circle cx="9" r="5" fill="var(--color-plum)" />
          <circle cx="35" r="5" fill="var(--color-plum)" />
          <path d="M9 0C12 -9 32 -9 35 0" fill="none" stroke="var(--color-paper-ink)" stroke-width="3.5" stroke-linecap="round" />
        </g>
      </svg>
    </div>

    <CloseButton class="absolute top-8 right-2 wide:right-4" @click="close" />
  </DeskWindow>
</template>
