<script setup lang="ts">
// The notebook. Its page flips over and the skills are written in line by line.
// A wide screen shows two pages at a time, a phone one. The visitor turns them with the arrows or a finger.
import { nextTick, useTemplateRef } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { Timing, WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import { notebookBody } from '../drawings/bodies'
import NotebookDrawing from '../drawings/NotebookDrawing.vue'
import PencilDrawing from '../drawings/PencilDrawing.vue'
import CloseButton from './CloseButton.vue'
import DeskWindow from './DeskWindow.vue'
import NotebookPage from './NotebookPage.vue'
import { LINE_HEIGHT, useNotebookPages, type Direction } from './notebookPages'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t } = useLanguage()

const { size, isWide, pages, openedAt, inView, isOnLeft, isTurnedAway, layer, arrowsOn, turn } = useNotebookPages()

const paper = useTemplateRef('paper')

async function clickArrow(direction: Direction) {
  turn(direction)
  // The arrow that was clicked is now covered, so the focus moves to the same one on the new page, if there is one.
  await nextTick()
  const arrows = Array.from(paper.value!.querySelectorAll<HTMLElement>('[data-page]:not([inert]) [data-turn]'))
  const same = arrows.find((arrow) => arrow.dataset.turn === direction)
  ;(same ?? arrows[0])?.focus({ preventScroll: true })
}

const PAGE_TURN = 'motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-[cubic-bezier(.45,.05,.3,1)]'

/** How far a finger has to move sideways to turn the page, in pixels. */
const SWIPE = 40
let touchedAt = 0

function swipe({ clientX, pointerType }: PointerEvent) {
  // A mouse selects text this way.
  if (pointerType === 'mouse') return
  const moved = clientX - touchedAt
  if (Math.abs(moved) >= SWIPE) turn(moved < 0 ? 'next' : 'previous')
}

/** The rings between the two pages on a wide screen, from the top of the notebook. */
const RINGS = 13
const FIRST_RING = 40
const NEXT_RING = 42
/** The arc of a ring, and the short end that closes it behind the notebook on a phone. */
const RING_PARTS = { front: 'M35 0C32 -9 12 -9 9 0', back: 'M9 0C8.3 2 9 3.5 12 3.5H26' }

/** How round the corners at the spine are on the drawing, once it is as large as the window. */
const SPINE_CORNER = 12

/** The pencil on the drawing: the middle of PencilDrawing on it, in the units of the drawing, and its size and tilt. */
const DRAWN_PENCIL = { x: 210.4, y: 328.6, scale: 13 / 16, tilt: 28 }

const PAPER_APPEARS = { at: 400, duration: 80 }
const DRAWING_FADES = { at: 440, duration: 200 }
const PAGE_FLIPS = { at: 420, duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)' }
const PENCIL_SLIDES = { at: 400, duration: 500 }
/** At once, because corners cannot change smoothly without painting the page again and again. */
const SPINE_STRAIGHTENS = { at: 660, duration: 1 }
const RINGS_APPEAR = { at: 620, duration: 160 }
const LEFT_PAGE_WRITES = { at: 860, duration: 240, gap: 60, easing: 'linear' }
const RIGHT_PAGE_WRITES = { ...LEFT_PAGE_WRITES, at: 1000 }
const ARROWS_APPEAR = { at: 1300, duration: 240 }

const steps: WindowSteps = ({ step, stepEach, find, findAll, width, height, narrow }) => {
  const hidden = { opacity: 0 }
  const visible = { opacity: 1 }
  const inPlace = { transform: 'none' }
  // Until the notebook opens, only the drawing shows. The paper under it would stick out.
  for (const page of findAll('[data-page]')) step(page, hidden, visible, PAPER_APPEARS)
  const showRings = (timing: Timing) => findAll('[data-rings]').forEach((rings) => step(rings, hidden, visible, timing))

  if (narrow) {
    step(find('[data-drawing]'), visible, hidden, DRAWING_FADES)
    showRings(DRAWING_FADES)
  } else {
    step(find('[data-cover]'), { transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }, PAGE_FLIPS)
    step(find('[data-page="0"]'), { transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }, PAGE_FLIPS)
    showRings(RINGS_APPEAR)
    const cornersAtSpine = (radius: number) => ({ borderTopLeftRadius: `${radius}px`, borderBottomLeftRadius: `${radius}px` })
    step(find('[data-page="1"]'), cornersAtSpine(SPINE_CORNER), cornersAtSpine(0), SPINE_STRAIGHTENS)
  }

  // Not the buttons themselves, because an animated opacity would stop them from dimming under the mouse.
  for (const arrow of findAll('[data-turn] svg')) step(arrow, hidden, visible, ARROWS_APPEAR)

  // The pencil lies on the drawing at first. It slides off to its place below the notebook.
  const pencil = find('[data-pencil]')!
  const unitX = width / notebookBody.width
  const unitY = height / notebookBody.height
  const place = pencil.getBoundingClientRect()
  const notebook = find('[data-anchor]')!.getBoundingClientRect()
  const right = notebook.left + DRAWN_PENCIL.x * unitX - (place.left + place.width / 2)
  const down = notebook.top + DRAWN_PENCIL.y * unitY - (place.top + place.height / 2)
  step(
    pencil,
    { translate: `${right}px ${down}px`, rotate: `${DRAWN_PENCIL.tilt}deg`, scale: DRAWN_PENCIL.scale * unitX },
    { translate: '0px 0px', rotate: getComputedStyle(pencil).rotate, scale: 1 },
    PENCIL_SLIDES,
  )
  step(find('[data-pencil-on-desk]'), visible, hidden, PENCIL_SLIDES)

  // The lines are uncovered from left to right. Each one moves in from the left while its text moves
  // the other way as much, so the text itself stays in place.
  const write = (page: string, timing: typeof LEFT_PAGE_WRITES) => {
    stepEach(findAll(`${page} [data-line]`), { transform: 'translateX(-100%)' }, inPlace, timing)
    stepEach(findAll(`${page} [data-line] > span`), { transform: 'translateX(100%)' }, inPlace, timing)
  }
  write('[data-page="0"]', LEFT_PAGE_WRITES)
  if (!narrow) write('[data-page="1"]', RIGHT_PAGE_WRITES)
}
</script>

<template>
  <DeskWindow
    v-slot="{ close }"
    :label="t('skills.title')"
    :item="item"
    :steps="steps"
    class="pb-12 font-hand text-[22px] leading-9 text-paper-ink wide:text-[24px]"
    :style="{ width: `${size.width}px` }"
    @closing="openedAt = 0"
    @closed="$emit('closed')"
  >
    <h2 class="sr-only">{{ t('skills.title') }}</h2>

    <!-- A phone so narrow that a line does not fit makes it higher. -->
    <div
      ref="paper"
      class="relative grid touch-pan-y touch-pinch-zoom perspective-[2200px] wide:block"
      :style="{ minHeight: `${size.height}px` }"
      @pointerdown="touchedAt = $event.clientX"
      @pointerup="swipe"
    >
      <!-- Where the drawing lands: the only page in view, or the right one. Not a page itself, because those turn away. -->
      <div data-anchor class="pointer-events-none absolute inset-0 wide:left-1/2"></div>

      <!-- The drawing from the desk. On a wide screen it flips together with the first page, which is its other side. -->
      <div
        data-cover
        class="pointer-events-none relative z-1 origin-left backface-hidden [grid-area:1/1] wide:absolute wide:inset-y-0 wide:left-1/2 wide:w-1/2 wide:-rotate-y-180"
      >
        <!-- Larger than the page, because the drawing has room for the shadow around the notebook. -->
        <div data-drawing class="absolute -top-[1.52%] -left-[4.05%] h-[106.6%] w-[111.5%] opacity-0 wide:opacity-100">
          <NotebookDrawing without-pencil class="over-desk h-full" />
          <NotebookDrawing without-pencil data-as-on-desk class="absolute inset-0 h-full opacity-0" />
        </div>
      </div>

      <template v-for="(groups, page) in pages" :key="page">
        <NotebookPage
          :data-page="page"
          :groups="groups"
          :arrows="arrowsOn(page)"
          :inert="!inView(page)"
          class="backface-hidden wide:absolute wide:inset-y-0 wide:w-1/2"
          :class="[
            PAGE_TURN,
            isOnLeft(page)
              ? 'right-1/2 origin-right rounded-l-[9px] wide:before:right-0 wide:before:left-auto'
              : 'relative origin-left rounded-[9px] [grid-area:1/1] wide:left-1/2 wide:rounded-l-none',
            isTurnedAway(page) && (isOnLeft(page) ? 'rotate-y-180' : '-rotate-y-180'),
          ]"
          :style="{ zIndex: layer(page) }"
          @turn="clickArrow"
        />
        <!-- The back of the page on a phone. Once it is turned there is no room for it, so it fades out on the way. -->
        <div
          v-if="!isWide"
          class="pointer-events-none absolute inset-y-0 right-full w-full origin-right backface-hidden"
          :class="[PAGE_TURN, { 'rotate-y-180': !isTurnedAway(page) }]"
        >
          <div
            class="h-full rounded-[9px] bg-paper motion-safe:transition-opacity motion-safe:duration-250"
            :class="{ 'opacity-0 motion-safe:delay-250': isTurnedAway(page) }"
          ></div>
        </div>
      </template>

      <!-- Across, just below the notebook, so it is not in the way when the pages turn. -->
      <div data-pencil class="pointer-events-none absolute top-[calc(100%-67px)] left-1/2 z-2 -ml-3 w-6 rotate-84">
        <PencilDrawing aside class="over-desk" />
        <PencilDrawing data-pencil-on-desk class="absolute inset-0 opacity-0" />
      </div>

      <!-- Between the two pages, or around the left edge on a phone. The height ends between two rings, so none is cut in half. -->
      <svg
        v-for="(shape, part) in RING_PARTS"
        :key="part"
        data-rings
        aria-hidden="true"
        class="pointer-events-none absolute top-0 left-[min(6.1%,26px)] -ml-[35px] h-[round(down,100%,36px)] w-11 wide:left-1/2 wide:-ml-[22px] wide:h-[calc(round(down,100%-19px,42px)+19px)]"
        :class="part === 'front' ? 'z-2' : 'wide:hidden'"
        :style="part === 'back' && { zIndex: -pages.length - 1 }"
        stroke-width="3.5"
        stroke-linecap="round"
      >
        <defs>
          <pattern :id="`rings-${part}`" width="44" :height="LINE_HEIGHT" patternUnits="userSpaceOnUse">
            <g :transform="`translate(0 ${LINE_HEIGHT / 2})`">
              <circle v-if="part === 'front'" cx="35" r="5" fill="var(--color-plum)" />
              <path :d="shape" fill="none" stroke="var(--color-paper-ink)" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" :fill="`url(#rings-${part})`" class="wide:hidden" />
        <g v-if="part === 'front'" class="max-wide:hidden">
          <g v-for="ring in RINGS" :key="ring" :transform="`translate(0 ${FIRST_RING + (ring - 1) * NEXT_RING})`">
            <circle v-for="hole in [9, 35]" :key="hole" :cx="hole" r="5" fill="var(--color-plum)" />
            <path :d="shape" fill="none" stroke="var(--color-paper-ink)" />
          </g>
        </g>
      </svg>

      <!-- On a wide screen it lies on the right page, so the page that flips covers it at first. -->
      <CloseButton class="absolute top-8 right-2 wide:right-4 wide:z-0" @click="close" />
    </div>
  </DeskWindow>
</template>
