import { computed, onMounted, onUnmounted, ref } from 'vue'

/* Scroll position + viewport height, throttled to one update per frame. */
export function useScrollState() {
  const scrollY = ref(0)
  const viewportHeight = ref(800)
  let ticking = false

  const read = () => {
    scrollY.value = window.scrollY
    ticking = false
  }

  const onScroll = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(read)
  }

  const onResize = () => {
    viewportHeight.value = window.innerHeight
  }

  onMounted(() => {
    read()
    onResize()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
  })

  const scrolled = computed(() => scrollY.value > 36)

  const heroProgress = computed(() =>
    Math.min(Math.max(scrollY.value / viewportHeight.value, 0), 1),
  )

  return { scrollY, scrolled, heroProgress }
}
