<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage'
import { labels } from '../content'

const { t, otherLang, switchLanguage } = useLanguage()
</script>

<template>
  <button
    class="h-11 w-12 text-[17px] leading-none font-semibold"
    :lang="otherLang"
    :aria-label="t(labels.toOtherLang)"
    :title="t(labels.toOtherLang)"
    @click="switchLanguage"
  >
    {{ t(labels.otherLang) }}
  </button>
</template>
