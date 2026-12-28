<script setup lang="ts">
// The chat bubble. It turns into a chat and the messages pop in one by one.
import { computed } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import { bubbleBody } from '../drawings/bodies'
import BubbleDrawing from '../drawings/BubbleDrawing.vue'
import CloseButton from './CloseButton.vue'
import CopyButton from './CopyButton.vue'
import DeskWindow from './DeskWindow.vue'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t } = useLanguage()

interface Message {
  text: string
  /** Only the answers have one. The questions come from the visitor. */
  link?: { label: string; url: string }
  canCopy?: boolean
  /** A file from the company itself. Their rules: only as a link to your own page, in black or white, never changed. */
  logo?: string
}

const messages = computed<Message[]>(() => [
  { text: t('contact.askReach') },
  { text: t('contact.sayEmail'), link: { label: t('contact.email'), url: t('contact.emailLink') }, canCopy: true },
  { text: t('contact.sayLinkedin'), link: { label: t('contact.linkedin'), url: t('contact.linkedinLink') }, logo: '/logos/linkedin.png' },
  { text: t('contact.askCode') },
  { text: t('contact.sayGithub'), link: { label: t('contact.github'), url: t('contact.githubLink') }, logo: '/logos/github.svg' },
])

/** The tail of the open window, in pixels. It hangs below the window. */
const TAIL = { left: 80, width: 92, height: 66 }
/** The same tail on the drawing, and the round corners there. In the units of the drawing. */
const DRAWN_TAIL = { left: 34, width: 44, height: 34 }
const DRAWN_CORNER = 34

/** The plum bubble is put together from two bars and four circles, so its corners can change by moving alone. */
const CIRCLES = [
  'top-0 left-0 origin-top-left',
  'top-0 right-0 origin-top-right',
  'bottom-0 left-0 origin-bottom-left',
  'bottom-0 right-0 origin-bottom-right',
]

const CHAT_APPEARS = { at: 420, duration: 200 }
/** The window shape stays hidden during the flight, or it would shine through at the edges of the plum. */
const WINDOW_APPEARS = { at: 360, duration: 20 }
const PLUM_FADES = { at: 380, duration: 240 }
const MESSAGE_POPS_IN = { at: 520, duration: 280, gap: 110 }

const steps: WindowSteps = ({ step, stepEach, duringFlight, find, findAll, width, height }) => {
  // One unit of the drawing, once it is pulled to the size of the window.
  const unitX = width / bubbleBody.width
  const unitY = height / bubbleBody.height

  // The bubble takes the shape of the window on the way, so its corners, tail and dots never look stretched.
  const atRest = { transform: 'none' }
  const circles = findAll('[data-circle]')
  const corner = circles[0]!.clientWidth / 2
  const drawnCornerX = DRAWN_CORNER * unitX
  const drawnCornerY = DRAWN_CORNER * unitY
  for (const circle of circles) {
    duringFlight(circle, { transform: `scale(${drawnCornerX / corner},${drawnCornerY / corner})` }, atRest)
  }
  const lower = (height - 2 * drawnCornerY) / (height - 2 * corner)
  const narrower = (width - 2 * drawnCornerX) / (width - 2 * corner)
  duringFlight(find('[data-bar-across]'), { transform: `scaleY(${lower})` }, atRest)
  duringFlight(find('[data-bar-down]'), { transform: `scaleX(${narrower})` }, atRest)
  const moved = DRAWN_TAIL.left * unitX - TAIL.left
  const wider = (DRAWN_TAIL.width * unitX) / TAIL.width
  const higher = (DRAWN_TAIL.height * unitY) / TAIL.height
  for (const tail of findAll('[data-tail]')) {
    duringFlight(tail, { transform: `translateX(${moved}px) scale(${wider},${higher})` }, atRest)
  }
  duringFlight(find('[data-dots]'), { transform: `scaleY(${unitY / unitX})` }, atRest)

  step(find('[data-shape]'), { opacity: 0 }, { opacity: 1 }, WINDOW_APPEARS)
  step(find('[data-plum]'), { opacity: 1 }, { opacity: 0 }, PLUM_FADES)
  step(find('[data-chat]'), { opacity: 0 }, { opacity: 1 }, CHAT_APPEARS)
  const small = { opacity: 0, transform: 'translateY(16px) scale(.94)' }
  stepEach(findAll('[data-message]'), small, { opacity: 1, transform: 'none' }, MESSAGE_POPS_IN)
}
</script>

<template>
  <DeskWindow
    v-slot="{ close }"
    :label="t('contact.title')"
    :item="item"
    :steps="steps"
    class="w-full max-w-155 text-[18px] wide:text-[19px]"
    @closed="$emit('closed')"
  >
    <BubbleDrawing data-as-on-desk only="shadow" class="absolute inset-0 h-full overflow-visible opacity-0" />

    <!-- The shape of the window, and the same shape in plum on top of it, which fades out after the flight. -->
    <div
      v-for="isPlum in [false, true]"
      :key="String(isPlum)"
      :data-plum="isPlum || undefined"
      data-shape
      class="absolute inset-0"
      :class="isPlum ? 'pointer-events-none text-plum opacity-0' : 'text-window'"
    >
      <template v-if="isPlum">
        <div data-bar-across class="absolute inset-x-0 inset-y-8 bg-current wide:inset-y-10"></div>
        <div data-bar-down class="absolute inset-x-8 inset-y-0 bg-current wide:inset-x-10"></div>
        <div
          v-for="place in CIRCLES"
          :key="place"
          data-circle
          class="absolute size-16 rounded-full bg-current wide:size-20"
          :class="place"
        ></div>
      </template>
      <div v-else class="absolute inset-0 rounded-4xl bg-current wide:rounded-[40px]"></div>
      <!-- Starts a little higher than the edge, so there is no gap between them. -->
      <svg
        data-tail
        aria-hidden="true"
        viewBox="0 0 60 44"
        preserveAspectRatio="none"
        class="absolute top-[calc(100%-1px)] origin-top-left"
        :style="{ left: `${TAIL.left}px`, width: `${TAIL.width}px`, height: `${TAIL.height + 1}px` }"
      >
        <path d="M0 0H60L0 44Z" fill="currentColor" />
      </svg>
      <BubbleDrawing v-if="isPlum" data-dots only="dots" class="absolute inset-0 m-auto max-w-[47%]" />
    </div>

    <div data-chat class="relative flex min-h-120 flex-col gap-3 px-4.5 py-6 wide:min-h-130 wide:p-8.5">
      <div class="-mt-2 mb-0.5 flex items-center justify-between">
        <h2 class="text-[26px] leading-[1.2] font-semibold">{{ t('contact.title') }}</h2>
        <CloseButton class="-mr-2" @click="close" />
      </div>

      <p
        v-for="({ text, link, canCopy, logo }, i) in messages"
        :key="i"
        data-message
        class="max-w-[88%] rounded-3xl px-5 py-3 wide:max-w-[80%]"
        :class="
          link
            ? 'origin-bottom-left self-start rounded-bl-md bg-message wrap-anywhere'
            : 'origin-bottom-right self-end rounded-br-md bg-plum text-on-plum'
        "
      >
        {{ text }}
        <!-- Only the links with a logo lead to a website. The email opens the mail app, and a new tab would stay empty. -->
        <a
          v-if="link"
          :href="link.url || undefined"
          :target="logo && '_blank'"
          class="link-effect origin-left [--grow:1.03]"
          :class="{ 'whitespace-nowrap': logo }"
        >
          <span class="underline">{{ link.label }}</span>
          <img v-if="logo" :src="logo" alt="" class="ml-2 inline size-5 object-contain align-[-0.2em] dark:invert" />
        </a>
        <CopyButton v-if="link && canCopy" :text="link.label" />
      </p>

      <div data-message class="mt-auto">
        <a
          :href="t('contact.emailLink') || undefined"
          class="link-effect flex min-h-14 items-center justify-center rounded-[28px] bg-ink font-semibold text-page [--grow:1.02]"
        >
          {{ t('contact.send') }}
        </a>
      </div>
    </div>
  </DeskWindow>
</template>
