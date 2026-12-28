<script setup lang="ts">
// The chat bubble. It turns into a chat and the messages pop in one by one.
import { computed } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import type { WindowSteps } from '../../composables/useWindowAnimation'
import type { DeskItem } from '../DeskObject.vue'
import BubbleDrawing from '../drawings/BubbleDrawing.vue'
import CloseButton from './CloseButton.vue'
import DeskWindow from './DeskWindow.vue'

defineProps<{ item: DeskItem }>()
defineEmits<{ closed: [] }>()

const { t } = useLanguage()

interface Message {
  text: string
  /** Only the answers have one. The questions come from the visitor. */
  link?: { label: string; url: string }
}

const messages = computed<Message[]>(() => [
  { text: t('contact.askReach') },
  { text: t('contact.sayEmail'), link: { label: t('contact.email'), url: t('contact.emailLink') } },
  { text: t('contact.askCode') },
  { text: t('contact.sayGithub'), link: { label: t('contact.github'), url: t('contact.githubLink') } },
  { text: t('contact.sayLinkedin'), link: { label: t('contact.linkedin'), url: t('contact.linkedinLink') } },
])

const CHAT_APPEARS = { at: 380, duration: 200 }
const BUBBLE_GOES = { at: 600, duration: 60 }
const MESSAGE_POPS_IN = { at: 520, duration: 280, gap: 130 }

const steps: WindowSteps = ({ step, stepEach, find, findAll }) => {
  step(find('[data-bubble]'), { opacity: 1 }, { opacity: 0 }, BUBBLE_GOES)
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
    class="w-full text-[18px] wide:w-[620px] wide:text-[19px]"
    @closed="$emit('closed')"
  >
    <!-- Higher than the window, because the tail of the bubble hangs below it. -->
    <div data-bubble class="pointer-events-none absolute inset-x-0 top-0 h-[118.9%] opacity-0">
      <BubbleDrawing stretched />
    </div>

    <div
      data-chat
      class="relative flex min-h-[480px] flex-col gap-3 rounded-4xl bg-window px-[18px] py-6 wide:min-h-[520px] wide:rounded-[40px] wide:p-[34px]"
    >
      <svg aria-hidden="true" viewBox="0 0 60 44" class="absolute -bottom-[66px] left-20 h-[68px] w-[92px]">
        <path d="M0 0H60L0 44Z" fill="var(--color-window)" />
      </svg>

      <div class="-mt-2 mb-0.5 flex items-center justify-between">
        <h2 class="text-[26px] leading-[1.2] font-semibold">{{ t('contact.title') }}</h2>
        <CloseButton class="-mr-2" @click="close" />
      </div>

      <p
        v-for="({ text, link }, i) in messages"
        :key="i"
        data-message
        class="max-w-[88%] rounded-3xl px-5 py-3 wide:max-w-[80%]"
        :class="link ? 'self-start rounded-bl-md bg-message wrap-anywhere' : 'self-end rounded-br-md bg-plum text-on-plum'"
      >
        {{ text }}
        <a v-if="link" :href="link.url || undefined" class="underline hover:decoration-2">{{ link.label }}</a>
      </p>

      <a
        data-message
        :href="t('contact.emailLink') || undefined"
        class="mt-auto flex min-h-14 items-center justify-center rounded-[28px] bg-ink font-semibold text-page"
      >
        {{ t('contact.send') }}
      </a>
    </div>
  </DeskWindow>
</template>
