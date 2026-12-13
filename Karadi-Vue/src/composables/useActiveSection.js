import { onMounted, onUnmounted, ref } from 'vue'

/* Returns the id of the section currently crossing the middle of the screen. */
export function useActiveSection(ids) {
  const active = ref('')
  let observer

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) active.value = entry.target.id
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })

  onUnmounted(() => observer?.disconnect())

  return active
}
