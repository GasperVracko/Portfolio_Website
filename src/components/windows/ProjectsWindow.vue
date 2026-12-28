<script setup lang="ts">
// The folder. Its front slides down and the project sheets rise out.
//
// This is the layout for 1 or 2 projects. The design also has a grid for 3 to 9 projects
// and smaller sheets with divider tabs for 10 or more. When they are needed, choose between
// them here by projectIds.length. The folder and the animation can stay the same.
import type { WindowSteps } from '../../composables/useWindowAnimation'
import { useLanguage } from '../../composables/useLanguage'
import { projectIds } from '../../translations'
import type { DeskItem } from '../DeskObject.vue'
import { folderBody, folderMarkScale } from '../drawings/bodies'
import BranchMark from '../drawings/BranchMark.vue'
import FolderDrawing from '../drawings/FolderDrawing.vue'
import CloseButton from './CloseButton.vue'
import DeskWindow from './DeskWindow.vue'
import ProjectSheet from './ProjectSheet.vue'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t } = useLanguage()
const sideBySide = projectIds.length > 1

/** How much of the drawn folder its front covers, and how much of it is above the back, where the tab is. */
const FRONT_COVERS = 0.685
const TAB_COVERS = 0.15
/** How high the tab is on the open folder, in pixels. */
const TAB_HEIGHT = 59
/** How much of the front still shows when the folder is open, in pixels. */
const FRONT_LEFT_OVER = 72
/** The mark on the open folder: its size and the distance from the top of the front to its middle, in pixels. */
const MARK_SIZE = 50
const MARK_MIDDLE = 35
/** Width and height of the drawing area around the mark. */
const MARK_VIEW = 120

const FRONT_SLIDES = { at: 400, duration: 460 }
const SHEET_RISES = { at: 430, duration: 620, gap: 110 }
const STRIP_GOES = { at: 700, duration: 60 }

const steps: WindowSteps = ({ step, stepEach, duringFlight, find, findAll, width, height, narrow }) => {
  // At first the folder looks like on the desk: the front covers it, with the mark large in the middle.
  const frontHeight = height * FRONT_COVERS
  const frontUp = Math.max(0, Math.round(frontHeight - FRONT_LEFT_OVER))
  const markDown = Math.round(frontHeight / 2 - MARK_MIDDLE)
  // One unit of the drawing, once it is pulled to the size of the window.
  const unitX = width / folderBody.width
  const unitY = height / folderBody.height
  const markScale = unitX * folderMarkScale * (MARK_VIEW / MARK_SIZE)
  const atRest = { transform: 'none' }
  const drawnTab = height * TAB_COVERS
  duringFlight(find('[data-tab]'), { transform: `scaleY(${drawnTab / TAB_HEIGHT})` }, atRest)
  duringFlight(find('[data-back]'), { transform: `scaleY(${(height - drawnTab) / (height - TAB_HEIGHT)})` }, atRest)
  duringFlight(find('[data-mark-shape]'), { transform: `scaleY(${unitY / unitX})` }, atRest)
  step(find('[data-front]'), { transform: `translateY(-${frontUp}px)` }, atRest, FRONT_SLIDES)
  step(find('[data-mark]'), { transform: `translateY(${markDown}px) scale(${markScale})` }, atRest, FRONT_SLIDES)

  const inTheFolder = { transform: 'translateY(112%)' }
  const cornerWaits = sideBySide && !narrow ? SHEET_RISES.gap : 0
  stepEach(findAll('[data-sheet]'), inTheFolder, atRest, SHEET_RISES)
  step(find('[data-corner]'), inTheFolder, atRest, { ...SHEET_RISES, at: SHEET_RISES.at + cornerWaits })

  // The strip of paper from the drawing, until the real sheet takes over. It grows as wide as the sheets.
  const widthOf = (selector: string) => find(selector)!.getBoundingClientRect().width
  const asWide = `scaleX(${widthOf('[data-sheets]') / widthOf('[data-strip]')})`
  step(find('[data-strip]'), atRest, { transform: asWide }, FRONT_SLIDES)
  step(find('[data-strip]'), { opacity: 1 }, { opacity: 0 }, STRIP_GOES)
}
</script>

<template>
  <DeskWindow
    v-slot="{ close }"
    :label="t('projects.title')"
    :item="item"
    :steps="steps"
    class="w-full text-paper-ink"
    :class="sideBySide ? 'max-w-[960px]' : 'max-w-[740px]'"
    @closed="$emit('closed')"
  >
    <h2 class="sr-only">{{ t('projects.title') }}</h2>

    <div data-anchor class="absolute inset-x-0 top-[70px] bottom-0 wide:top-24">
      <FolderDrawing data-as-on-desk only-shadow class="absolute inset-0 h-full overflow-visible opacity-0" />
      <!-- One pixel higher than the tab, so there is no gap above the back. -->
      <svg
        data-tab
        aria-hidden="true"
        class="absolute top-0 left-0 w-[43%] origin-top"
        :style="{ height: `${TAB_HEIGHT + 1}px` }"
        viewBox="0 0 370 60"
        preserveAspectRatio="none"
      >
        <path d="M0 14Q0 0 14 0H292L346 60H0Z" fill="var(--color-folder-back)" />
      </svg>
      <div
        data-back
        class="absolute inset-x-0 bottom-0 origin-bottom rounded-[0_14px_14px_14px] bg-folder-back"
        :style="{ top: `${TAB_HEIGHT}px` }"
      ></div>
      <div data-strip class="absolute inset-x-[5%] top-[20.3%] h-[40%] bg-folder-paper opacity-0"></div>
    </div>

    <!-- Hides what is still below the folder: the sheets before they rise and the rest of the front. -->
    <div class="relative overflow-clip rounded-b-[14px] pb-[72px]">
      <div
        data-sheets
        class="relative mx-3.5 grid gap-3 wide:gap-5"
        :class="sideBySide ? 'wide:mx-8 wide:grid-cols-2' : 'wide:mx-[38px]'"
      >
        <ProjectSheet v-for="id in projectIds" :key="id" :project-id="id" :half-width="sideBySide" />
        <!-- The X lies on the sheet in the top right corner and rises together with it. -->
        <div data-corner class="pointer-events-none absolute inset-0">
          <CloseButton
            class="pointer-events-auto absolute top-3 right-3 text-paper wide:top-6 wide:right-6"
            @click="close"
          />
        </div>
      </div>

      <div data-front class="pointer-events-none absolute inset-x-0 -bottom-[330px] h-[400px] rounded-[14px] bg-folder-front">
        <div data-mark class="absolute top-2.5 left-1/2 -ml-[25px]">
          <svg
            data-mark-shape
            aria-hidden="true"
            :width="MARK_SIZE"
            :height="MARK_SIZE"
            :viewBox="`${-MARK_VIEW / 2} ${-MARK_VIEW / 2} ${MARK_VIEW} ${MARK_VIEW}`"
          >
            <BranchMark />
          </svg>
        </div>
      </div>
    </div>
  </DeskWindow>
</template>
