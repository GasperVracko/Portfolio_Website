<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage'

const { t, otherLanguage, switchLanguage } = useLanguage()
</script>

<template>
  <button
    class="link-effect h-11 w-12 text-[17px] leading-none font-semibold"
    :lang="otherLanguage"
    :aria-label="t('buttons.toOtherLanguage')"
    :title="t('buttons.toOtherLanguage')"
    @click="switchLanguage"
  >
    {{ t('buttons.otherLanguage') }}
  </button>
</template>
