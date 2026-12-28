// The pages of the notebook: how large it is, what fits on each page and which ones are in view.
import { computed, onBeforeUnmount, ref } from 'vue'
import { useLanguage } from '../../composables/useLanguage'
import { wideScreen } from '../../composables/useWindowAnimation'
import type { Texts } from '../../translations'
import { notebookBody } from '../drawings/bodies'

export type Direction = 'previous' | 'next'
type Group = Texts['skills']['groups'][number]

/** One line of the paper, and the edge below the last one. In pixels, like all sizes here. */
export const LINE_HEIGHT = 36
const BOTTOM_EDGE = 9
/** The largest open notebook, and the space to leave around it. Below it there is also the pencil. */
const ON_WIDE_SCREEN = { width: 880, height: 585, besides: 66, aboveAndBelow: 96 }
const ON_PHONE = { width: 560, height: Infinity, besides: 46, aboveAndBelow: 88 }
const NARROWEST = 300
const FEWEST_LINES = 12
/** The first line of a page stays empty and the last one is for the arrows. */
const LINES_WITHOUT_TEXT = 2

export function useNotebookPages() {
  const { section } = useLanguage()

  const measureScreen = () => ({
    isWide: wideScreen().matches,
    width: document.documentElement.clientWidth,
    height: window.innerHeight,
  })
  const screen = ref(measureScreen())
  const onResize = () => (screen.value = measureScreen())
  window.addEventListener('resize', onResize)
  onBeforeUnmount(() => window.removeEventListener('resize', onResize))
  const isWide = computed(() => screen.value.isWide)

  const size = computed(() => {
    const most = isWide.value ? ON_WIDE_SCREEN : ON_PHONE
    const freeWidth = Math.min(most.width, screen.value.width - most.besides)
    const freeHeight = Math.min(most.height, screen.value.height - most.aboveAndBelow)
    // On a phone it keeps the shape of the drawn notebook.
    const shape = notebookBody.width / notebookBody.height
    const width = isWide.value ? freeWidth : Math.min(freeWidth, Math.max(NARROWEST, freeHeight * shape))
    const height = isWide.value ? freeHeight : Math.min(freeHeight, width / shape)
    const lines = Math.max(FEWEST_LINES, Math.floor((height - BOTTOM_EDGE) / LINE_HEIGHT))
    return { width, lines, height: lines * LINE_HEIGHT + BOTTOM_EDGE }
  })

  const pagesInView = computed(() => (isWide.value ? 2 : 1))
  /** Each page gets as many whole groups as fit. On a wide screen there is a page on both sides, so the last one can be empty. */
  const pages = computed(() => {
    const room = size.value.lines - LINES_WITHOUT_TEXT
    const filled: Group[][] = []
    let used = Infinity
    for (const group of section('skills').groups) {
      const lines = group.lines.length + 1
      // The one more is the empty line between two groups.
      if (used + 1 + lines > room) {
        filled.push([])
        used = -1
      }
      filled.at(-1)!.push(group)
      used += 1 + lines
    }
    return filled.length % pagesInView.value ? [...filled, []] : filled
  })

  const openedAt = ref(0)
  /** The first page in view. */
  const first = computed(() => {
    // After the screen changes there can be fewer pages.
    const page = Math.min(openedAt.value, pages.value.length - 1)
    return page - (page % pagesInView.value)
  })
  const inView = (page: number) => page >= first.value && page < first.value + pagesInView.value
  const isOnLeft = (page: number) => isWide.value && page % 2 === 0

  /**
   * Every page turns around the spine on its own and is seen only from the front. On a wide screen a right page and the
   * next left one turn together, so they look like the two sides of one sheet.
   */
  const isTurnedAway = (page: number) => (isOnLeft(page) ? page > first.value : page < first.value)
  /** Under everything else. Pages to come lie below each other, and each turned one lies on those before it. */
  const layer = (page: number) => (isOnLeft(page) ? page - pages.value.length : -page)

  function arrowsOn(page: number) {
    const arrows: Direction[] = []
    if (page > 0 && (isOnLeft(page) || !isWide.value)) arrows.push('previous')
    if (page < pages.value.length - 1 && !isOnLeft(page)) arrows.push('next')
    return arrows
  }

  function turn(direction: Direction) {
    const to = first.value + (direction === 'next' ? pagesInView.value : -pagesInView.value)
    if (to >= 0 && to < pages.value.length) openedAt.value = to
  }

  return { size, isWide, pages, openedAt, inView, isOnLeft, isTurnedAway, layer, arrowsOn, turn }
}
