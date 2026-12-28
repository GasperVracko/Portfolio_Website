<script setup lang="ts">
defineProps<{
  /** For the window, where the pencil moves on its own. */
  withoutPencil?: boolean
}>()
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 330 420" class="block w-full">
    <g fill="var(--color-shadow)">
      <rect x="22" y="16" width="296" height="394" rx="8"/>
    </g>
    <rect x="12" y="6" width="296" height="394" rx="8" fill="var(--color-plum)" />
    <rect x="30" y="6" width="278" height="394" rx="6" fill="var(--color-paper)" />
    <path d="M56 76H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 110H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 144H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 178H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 212H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 246H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 280H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 314H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 348H286" stroke="var(--color-paper-line)" stroke-width="1.5"/>
    <path d="M56 68h110" stroke="var(--color-paper-ink)" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 136h150" stroke="var(--color-paper-ink)" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 170h96" stroke="var(--color-paper-ink)" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 204h174" stroke="var(--color-paper-ink)" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 238h128" stroke="var(--color-paper-ink)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="30" cy="40" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="74" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="108" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="142" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="176" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="210" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="244" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="278" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="312" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="346" r="5" fill="var(--color-hole)"/>
    <circle cx="30" cy="380" r="5" fill="var(--color-hole)"/>
    <g v-if="!withoutPencil" transform="translate(250 262) rotate(28)">
      <rect x="6" y="7" width="13" height="150" rx="3" fill="var(--color-shadow)"/>
      <path d="M0 14A6.5 6.5 0 0 1 13 14V124L6.5 146L0 124Z" fill="var(--color-yellow)"/>
      <path d="M4 137L6.5 146L9 137Z" fill="var(--color-paper-ink)"/>
      <path d="M0 14A6.5 6.5 0 0 1 13 14V24H0Z" fill="var(--color-red)"/>
    </g>
  </svg>
</template>
