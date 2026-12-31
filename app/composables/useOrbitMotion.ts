const START_ANGLES = [-2 * Math.PI / 3, 0, 2 * Math.PI / 3]
const PERIOD = 45000 // one gentle revolution in 45 seconds

/** Moves upright cards around a responsive ellipse; they are translated, never rotated. */
export function useOrbitMotion(orbit: Ref<HTMLElement | null>, cards: Ref<HTMLElement[]>) {
  const ready = ref(false)
  const paused = ref(false)
  let hovered = false
  let focused = false
  let visible = true
  let angle = 0
  let rx = 0
  let ry = 0
  let last = 0
  let raf = 0
  let reduced: MediaQueryList | undefined
  let resizeObserver: ResizeObserver | undefined
  let intersectionObserver: IntersectionObserver | undefined

  function place() {
    cards.value.forEach((card, index) => {
      const a = angle + START_ANGLES[index]!
      card.style.setProperty('--orbit-x', `${(Math.cos(a) * rx).toFixed(2)}px`)
      card.style.setProperty('--orbit-y', `${(Math.sin(a) * ry).toFixed(2)}px`)
    })
  }

  function measure() {
    if (!orbit.value) return
    const { clientWidth: w, clientHeight: h } = orbit.value
    const cardW = Math.max(...cards.value.map(card => card.offsetWidth))
    const cardH = Math.max(...cards.value.map(card => card.offsetHeight))
    rx = Math.max(0, Math.min(w / 2 - cardW / 2 - 5, 205))
    ry = Math.max(0, h / 2 - (w <= 440 ? 18 : 16) - cardH / 2 - 7)
    place()
  }

  function setPaused(value: boolean) {
    paused.value = value
    last = 0
  }

  function setHovered(value: boolean, event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    hovered = value
    last = 0
  }

  function setFocused(value: boolean) {
    focused = value
    last = 0
  }

  function toggle() {
    hovered = false
    focused = false
    setPaused(!paused.value)
  }

  function reset() {
    hovered = false
    focused = false
    angle = 0
    place()
    setPaused(!!reduced?.matches)
  }

  function tick(time: number) {
    if (!paused.value && !hovered && !focused && visible && !document.hidden) {
      if (last) angle = (angle + Math.min(time - last, 64) * 2 * Math.PI / PERIOD) % (2 * Math.PI)
      last = time
      place()
    }
    else {
      last = 0
    }
    raf = requestAnimationFrame(tick)
  }

  function onReducedChange(event: MediaQueryListEvent) {
    if (event.matches) setPaused(true)
  }

  onMounted(async () => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.addEventListener('change', onReducedChange)
    setPaused(reduced.matches)
    ready.value = true
    await nextTick()
    if (!orbit.value) return
    measure()
    resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(orbit.value)
    intersectionObserver = new IntersectionObserver((entries) => {
      visible = !!entries[0]?.isIntersecting
      last = 0
    }, { threshold: 0.05 })
    intersectionObserver.observe(orbit.value)
    raf = requestAnimationFrame(tick)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    resizeObserver?.disconnect()
    intersectionObserver?.disconnect()
    reduced?.removeEventListener('change', onReducedChange)
  })

  return { ready, paused, setPaused, setHovered, setFocused, toggle, reset }
}
