/*
  The opening animation of a window. The object flies from the desk to the middle, then opens up.
  Closing plays the same animation backwards at double speed. The timing comes from the approved design.
*/

/** Where an object lies on the desk: its centre, its size without the tilt, and the tilt in degrees. */
export interface Place {
  x: number
  y: number
  width: number
  height: number
  tilt: number
}

/** In milliseconds. */
export interface Timing {
  at: number
  duration: number
  easing?: string
}

/** Adds one movement to the animation. */
export type AddStep = (el: Element | null, from: Keyframe, to: Keyframe, timing: Timing) => void

export interface AnimationTools {
  step: AddStep
  /** The same movement for several elements, one after the other. The gap is the time between them. */
  stepEach: (els: Element[], from: Keyframe, to: Keyframe, timing: Timing & { gap: number }) => void
  find: (selector: string) => Element | null
  findAll: (selector: string) => Element[]
  /** Size of the part of the window that lands exactly on the object. */
  width: number
  height: number
  /** True when the windows fill the width of the screen. */
  narrow: boolean
}

/** The part of the animation that is different for each window. */
export type WindowSteps = (tools: AnimationTools) => void

const FLIGHT: Timing = { at: 0, duration: 640, easing: 'cubic-bezier(.4,.02,.18,1)' }
const VEIL: Timing = { at: 0, duration: 360 }
const CLOSE_BUTTON: Timing = { at: 380, duration: 220 }
const DEFAULT_EASING = 'cubic-bezier(.22,.8,.24,1)'
/** The window itself starts to move this much later, so the object has nearly landed. */
const LANDING_DELAY = 170
const CLOSING_SPEED = 2

const IN_THE_MIDDLE: Keyframe = { transform: 'translate(0px,0px) rotate(0deg) scale(1,1)' }

const wantsLessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function isNarrow() {
  const wide = getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-wide')
  return !matchMedia(`(min-width: ${wide})`).matches
}

/** The part of the window that lands on the object. The whole window, unless a part is marked. */
const landingPart = (windowElement: HTMLElement) => (windowElement.querySelector('[data-anchor]') ?? windowElement).getBoundingClientRect()

/** The first frame of the flight: the window squeezed into the object. Also sets the point it turns around. */
function onTheDesk(windowElement: HTMLElement, place: Place): Keyframe {
  const part = landingPart(windowElement)
  const whole = windowElement.getBoundingClientRect()
  const x = part.left + part.width / 2
  const y = part.top + part.height / 2
  windowElement.style.transformOrigin = `${x - whole.left}px ${y - whole.top}px`
  return {
    transform: `translate(${place.x - x}px,${place.y - y}px) rotate(${place.tilt}deg) scale(${place.width / part.width},${place.height / part.height})`,
  }
}

export function useWindowAnimation() {
  let flight: Animation | undefined
  let animations: Animation[] = []

  function play(windowElement: HTMLElement, veil: HTMLElement, from: Place, windowSteps: WindowSteps) {
    if (wantsLessMotion()) return

    const steps: { el: Element; frames: Keyframe[]; timing: Timing }[] = []
    const add: AddStep = (el, first, last, timing) => {
      if (el) steps.push({ el, frames: [first, last], timing })
    }
    const step: AddStep = (el, first, last, timing) => add(el, first, last, { ...timing, at: timing.at + LANDING_DELAY })
    const stepEach: AnimationTools['stepEach'] = (els, first, last, { gap, ...timing }) =>
      els.forEach((el, i) => step(el, first, last, { ...timing, at: timing.at + i * gap }))
    const find = (selector: string) => windowElement.querySelector(selector)
    const findAll = (selector: string) => Array.from(windowElement.querySelectorAll(selector))
    const { width, height } = landingPart(windowElement)

    add(windowElement, onTheDesk(windowElement, from), IN_THE_MIDDLE, FLIGHT)
    add(veil, { opacity: 0 }, { opacity: 1 }, VEIL)
    step(find('[data-close]'), { opacity: 0 }, { opacity: 1 }, CLOSE_BUTTON)
    windowSteps({ step, stepEach, find, findAll, width, height, narrow: isNarrow() })

    // All parts end at the same moment, so they stay in step when played backwards.
    const end = Math.max(...steps.map(({ timing }) => timing.at + timing.duration))
    animations = steps.map(({ el, frames, timing: { at, duration, easing = DEFAULT_EASING } }) =>
      el.animate(frames, { delay: at, duration, easing, fill: 'both', endDelay: end - at - duration }),
    )
    flight = animations[0]
  }

  /** Plays the animation backwards. `to` is where the object lies now, which may differ from where it took off. */
  async function playBackwards(windowElement: HTMLElement, to: Place) {
    if (!flight || wantsLessMotion()) return
    const landed = Number(flight.currentTime) >= FLIGHT.duration
    if (landed) (flight.effect as KeyframeEffect).setKeyframes([onTheDesk(windowElement, to), IN_THE_MIDDLE])
    for (const part of animations) {
      part.updatePlaybackRate(CLOSING_SPEED)
      part.reverse()
    }
    await Promise.allSettled(animations.map((part) => part.finished))
  }

  return { play, playBackwards }
}
