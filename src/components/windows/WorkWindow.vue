<script setup lang="ts">
// The phone. Its screen turns into the timeline of schools and jobs.
import { computed } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import PhoneDrawing from '../drawings/PhoneDrawing.vue'
import CloseButton from './CloseButton.vue'
import DeskWindow from './DeskWindow.vue'
import OutsideLink from './OutsideLink.vue'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t, section, read } = useLanguage()
const timeline = computed(() => section('work').timeline)

const SCREEN_LIGHTS_UP = { at: 400, duration: 220 }
const LINE_APPEARS = { at: 470, duration: 320, gap: 80 }

const steps: WindowSteps = ({ step, stepEach, find, findAll }) => {
  step(find('[data-screen]'), { opacity: 0 }, { opacity: 1 }, SCREEN_LIGHTS_UP)
  const lines = findAll('[data-line]')
  stepEach(lines, { opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }, LINE_APPEARS)
}
</script>

<template>
  <DeskWindow
    v-slot="{ close }"
    :label="t('work.title')"
    :item="item"
    :steps="steps"
    class="h-[620px] w-[306px]"
    @closed="$emit('closed')"
  >
    <!-- Wider than the window, because the drawing has room for the shadow around the phone. -->
    <div class="absolute -top-[17.2px] -left-[17.2px] w-[357.5px]">
      <PhoneDrawing class="over-desk" />
      <PhoneDrawing data-as-on-desk class="absolute inset-0 opacity-0" />
    </div>

    <!-- Only the list scrolls, so the title and the X stay in view. It fades out under the title and at the bottom of the screen. -->
    <div
      data-screen
      class="absolute inset-3.5 flex flex-col overflow-hidden rounded-[36px] bg-window pt-[58px] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-6 after:bg-linear-to-t after:from-window after:to-transparent"
    >
      <div class="over-desk absolute top-[18px] left-1/2 -ml-[7px] size-3.5 rounded-full bg-phone-body"></div>
      <h2
        data-line
        class="relative z-1 px-6 text-[30px] leading-[1.1] font-semibold after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-[22px] after:bg-linear-to-b after:from-window after:from-30% after:to-transparent"
      >
        {{ t('work.title') }}
      </h2>
      <ol class="min-h-0 flex-1 overflow-y-auto px-6 pt-[22px] pb-6">
        <li
          v-for="(entry, i) in timeline"
          :key="i"
          data-line
          class="relative pl-[26px] not-last:pb-6 not-last:after:absolute not-last:after:top-[19px] not-last:after:-bottom-[3px] not-last:after:left-[5px] not-last:after:w-0.5 not-last:after:bg-line"
        >
          <span
            class="absolute top-[5px] left-0 size-3 rounded-full border-2"
            :class="i === 0 ? 'border-yellow bg-yellow' : 'border-ink-soft'"
          ></span>
          <div class="text-[15px] text-ink-soft">{{ read(entry.years) }}</div>
          <h3 class="text-[20px] leading-tight font-semibold">
            <OutsideLink v-if="entry.placeLink" :label="read(entry.place)" :url="read(entry.placeLink)" class="origin-left" />
            <template v-else>{{ read(entry.place) }}</template>
          </h3>
          <div>{{ read(entry.role) }}</div>
          <p v-if="entry.about" class="mt-[5px] text-[15px] text-ink-soft">{{ read(entry.about) }}</p>
        </li>
      </ol>
    </div>

    <CloseButton class="absolute top-[66px] right-[26px]" @click="close" />
  </DeskWindow>
</template>
