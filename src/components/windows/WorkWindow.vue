<script setup lang="ts">
// The phone. Its screen turns into the list of jobs.
import { computed } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import PhoneDrawing from '../drawings/PhoneDrawing.vue'
import CloseButton from './CloseButton.vue'
import DeskWindow from './DeskWindow.vue'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t, section, read } = useLanguage()
const jobs = computed(() => section('work').jobs)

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
      <PhoneDrawing />
    </div>

    <div data-screen class="absolute inset-3.5 overflow-auto rounded-[36px] bg-window px-6 pt-[58px] pb-5">
      <div class="absolute top-[18px] left-1/2 -ml-[7px] size-3.5 rounded-full bg-phone-body"></div>
      <h2 data-line class="text-[30px] leading-[1.1] font-semibold">{{ t('work.title') }}</h2>
      <ol class="mt-[22px]">
        <li
          v-for="(job, i) in jobs"
          :key="i"
          data-line
          class="relative pb-6 pl-[26px] not-last:after:absolute not-last:after:top-[19px] not-last:after:-bottom-[3px] not-last:after:left-[5px] not-last:after:w-0.5 not-last:after:bg-line"
        >
          <span
            class="absolute top-[5px] left-0 size-3 rounded-full border-2"
            :class="i === jobs.length - 1 ? 'border-yellow bg-yellow' : 'border-ink-soft'"
          ></span>
          <div class="text-[15px] text-ink-soft">{{ read(job.years) }}</div>
          <h3 class="text-[20px] leading-tight font-semibold">{{ read(job.company) }}</h3>
          <div>{{ read(job.role) }}</div>
          <p class="mt-[5px] text-[15px] text-ink-soft">{{ read(job.about) }}</p>
        </li>
      </ol>
    </div>

    <CloseButton class="absolute top-[66px] right-[26px]" @click="close" />
  </DeskWindow>
</template>
