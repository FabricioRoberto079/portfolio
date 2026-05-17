import type { Directive } from 'vue'

interface RevealOptions {
  delay?: number
  threshold?: number
  rootMargin?: string
  once?: boolean
}

const observers = new WeakMap<Element, IntersectionObserver>()

function parseValue(value: unknown): RevealOptions {
  if (typeof value === 'number')
    return { delay: value }
  if (value && typeof value === 'object')
    return value as RevealOptions
  return {}
}

export const vReveal: Directive<HTMLElement, number | RevealOptions | undefined> = {
  mounted(el, binding) {
    const { delay = 0, threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = parseValue(binding.value)

    el.classList.add('reveal')
    if (delay)
      el.style.transitionDelay = `${delay}ms`

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          if (once)
            observer.unobserve(el)
        }
        else if (!once) {
          el.classList.remove('is-visible')
        }
      })
    }, { threshold, rootMargin })

    observer.observe(el)
    observers.set(el, observer)
  },

  unmounted(el) {
    const observer = observers.get(el)
    if (observer) {
      observer.disconnect()
      observers.delete(el)
    }
  },
}
