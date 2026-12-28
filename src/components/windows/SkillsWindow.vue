<script setup lang="ts">
// The notebook. Its page flips over and the skills are written in line by line.
import { computed } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import { notebookBody } from '../drawings/bodies'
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

/** How round the corners at the spine are on the drawing, once it is as large as the window. */
const SPINE_CORNER = 12

/** The pencil on the drawing: the middle of PencilDrawing on it, in the units of the drawing, and its size and tilt. */
const DRAWN_PENCIL = { x: 210.4, y: 328.6, scale: 13 / 16, tilt: 28 }
/** The tilt of the pencil on the open notebook. */
const PENCIL_TILT = 24

const PAPER_APPEARS = { at: 400, duration: 80 }
const DRAWING_FADES = { at: 440, duration: 200 }
const PAPER_UNROLLS = { at: 440, duration: 460 }
const PAGE_FLIPS = { at: 420, duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)' }
const PENCIL_SLIDES = { at: 400, duration: 500 }
/** At once, because corners cannot change smoothly without painting the page again and again. */
const SPINE_STRAIGHTENS = { at: 660, duration: 1 }
const RINGS_APPEAR = { at: 620, duration: 160 }
const LEFT_PAGE_WRITES = { at: 860, duration: 240, gap: 60, easing: 'linear' }
const RIGHT_PAGE_WRITES = { ...LEFT_PAGE_WRITES, at: 1000 }

const steps: WindowSteps = ({ step, stepEach, find, findAll, width, height, narrow }) => {
  const hidden = { opacity: 0 }
  const visible = { opacity: 1 }
  const inPlace = { transform: 'none' }
  // Until the notebook opens, only the drawing shows. The paper under it would stick out.
  const rightPage = find('[data-right-page]')
  step(rightPage, hidden, visible, PAPER_APPEARS)

  if (narrow) {
    // On a phone the pages lie one below the other. The notebook lands at the top and the paper unrolls down from it.
    const paper = find('[data-paper]')!
    const below = Math.max(0, paper.getBoundingClientRect().height - height)
    step(find('[data-left-page]'), hidden, visible, PAPER_APPEARS)
    step(find('[data-drawing]'), visible, hidden, DRAWING_FADES)
    // The edge moves down while the paper in it moves up as much, so the paper itself stays in place.
    step(find('[data-paper-edge]'), { transform: `translateY(-${below}px)` }, inPlace, PAPER_UNROLLS)
    step(paper, { transform: `translateY(${below}px)` }, inPlace, PAPER_UNROLLS)
  } else {
    step(find('[data-leaf]'), { transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }, PAGE_FLIPS)
    step(find('[data-rings]'), hidden, visible, RINGS_APPEAR)
    const cornersAtSpine = (radius: number) => ({ borderTopLeftRadius: `${radius}px`, borderBottomLeftRadius: `${radius}px` })
    step(rightPage, cornersAtSpine(SPINE_CORNER), cornersAtSpine(0), SPINE_STRAIGHTENS)
  }

  // The pencil lies on the drawing at first. It slides to its place while the page turns under it.
  // On a phone it moves down together with the edge of the paper.
  const sliding = narrow ? PAPER_UNROLLS : PENCIL_SLIDES
  const pencil = find('[data-pencil]')!
  const unit = width / notebookBody.width
  const place = pencil.getBoundingClientRect()
  const notebook = find('[data-anchor]')!.getBoundingClientRect()
  const right = notebook.left + DRAWN_PENCIL.x * unit - (place.left + place.width / 2)
  const down = notebook.top + DRAWN_PENCIL.y * unit - (place.top + place.height / 2)
  step(
    pencil,
    { translate: `${right}px ${down}px`, rotate: `${DRAWN_PENCIL.tilt}deg`, scale: DRAWN_PENCIL.scale * unit },
    { translate: '0px 0px', rotate: `${PENCIL_TILT}deg`, scale: 1 },
    sliding,
  )
  step(find('[data-pencil-on-desk]'), visible, hidden, sliding)

  // The lines are uncovered from left to right. Each one moves in from the left while its text moves
  // the other way as much, so the text itself stays in place.
  const write = (page: string, timing: typeof LEFT_PAGE_WRITES) => {
    stepEach(findAll(`${page} [data-line]`), { transform: 'translateX(-100%)' }, inPlace, timing)
    stepEach(findAll(`${page} [data-line] > span`), { transform: 'translateX(100%)' }, inPlace, timing)
  }
  write('[data-left-page]', LEFT_PAGE_WRITES)
  write('[data-right-page]', RIGHT_PAGE_WRITES)
}
</script>

<template>
  <DeskWindow
    v-slot="{ close }"
    :label="t('skills.title')"
    :item="item"
    :steps="steps"
    class="w-[calc(100%-18px)] max-w-[560px] font-hand text-[22px] leading-9 text-paper-ink wide:h-[585px] wide:max-w-[880px] wide:text-[24px]"
    @closed="$emit('closed')"
  >
    <h2 class="sr-only">{{ t('skills.title') }}</h2>

    <!-- Where the drawing lands: the right page, or the top of the paper on a phone. As wide and high as the drawn notebook. -->
    <div
      data-anchor
      class="absolute inset-x-0 top-0 aspect-[296/394] wide:left-1/2 wide:aspect-auto wide:h-full"
    ></div>

    <!-- Hides the paper that is not unrolled yet. Wider than the paper, because the drawing has a shadow. -->
    <div data-paper-edge class="-m-5 overflow-clip p-5 wide:m-0 wide:h-full wide:overflow-visible wide:p-0">
      <div data-paper class="relative wide:h-full wide:perspective-[2200px]">
        <!-- The page that flips: the drawing from the desk on the front, the left page on the back. -->
        <div
          data-leaf
          class="relative z-1 wide:absolute wide:top-0 wide:left-1/2 wide:h-full wide:w-1/2 wide:origin-left wide:-rotate-y-180 wide:transform-3d"
        >
          <!-- Larger than the page, because the drawing has room for the shadow around the notebook. -->
          <div
            data-drawing
            class="pointer-events-none absolute top-0 -left-[4.05%] z-1 -mt-[2.03%] w-[111.5%] opacity-0 wide:opacity-100 wide:backface-hidden"
          >
            <NotebookDrawing without-pencil class="over-desk" />
            <NotebookDrawing without-pencil data-as-on-desk class="absolute inset-0 opacity-0" />
          </div>
          <NotebookPage
            data-left-page
            :groups="skills.leftPage"
            class="rounded-t-[9px] wide:absolute wide:inset-0 wide:rotate-y-180 wide:rounded-l-[9px] wide:rounded-tr-none wide:backface-hidden wide:before:right-0 wide:before:left-auto"
          />
        </div>

        <NotebookPage
          data-right-page
          :groups="skills.rightPage"
          class="rounded-b-[9px] pt-0 pb-[216px] wide:pt-9 wide:rounded-r-[9px] wide:rounded-bl-none wide:absolute wide:top-0 wide:left-1/2 wide:h-full wide:w-1/2"
        />
        <div
          data-pencil
          class="pointer-events-none absolute right-16 bottom-[34px] z-2 w-6"
          :style="{ rotate: `${PENCIL_TILT}deg` }"
        >
          <PencilDrawing />
          <PencilDrawing on-desk data-pencil-on-desk class="absolute inset-0 opacity-0" />
        </div>

        <div data-rings class="absolute inset-y-0 left-1/2 z-2 -ml-[22px] hidden w-11 wide:block">
          <svg aria-hidden="true" class="block size-full" viewBox="0 0 44 585" preserveAspectRatio="none">
            <g v-for="ring in RINGS" :key="ring" :transform="`translate(0 ${FIRST_RING + (ring - 1) * NEXT_RING})`">
              <circle cx="9" r="5" fill="var(--color-plum)" />
              <circle cx="35" r="5" fill="var(--color-plum)" />
              <path d="M9 0C12 -9 32 -9 35 0" fill="none" stroke="var(--color-paper-ink)" stroke-width="3.5" stroke-linecap="round" />
            </g>
          </svg>
        </div>

        <!-- On a wide screen it lies on the right page, so the page that flips covers it at first. -->
        <CloseButton class="absolute top-8 right-2 wide:right-4 wide:z-0" @click="close" />
      </div>
    </div>
  </DeskWindow>
</template>
