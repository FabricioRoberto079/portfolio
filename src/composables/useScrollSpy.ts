import { onMounted, onUnmounted, ref } from 'vue'

export function useScrollSpy(sectionIds: string[]) {
  const activeSection = ref(sectionIds[0])
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const visibleSections = new Map<string, number>()

    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio)
          }
          else {
            visibleSections.delete(entry.target.id)
          }
        }

        let best = ''
        let bestRatio = 0
        for (const [id, ratio] of visibleSections) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }
        if (best) {
          activeSection.value = best
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el)
        observer.observe(el)
    }
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { activeSection }
}
