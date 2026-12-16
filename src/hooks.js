import { useEffect, useLayoutEffect, useState } from 'react'

/**
 * Reveals [data-reveal] elements inside `ref` as they scroll into view.
 * Content stays visible when motion is reduced or IntersectionObserver is missing.
 */
export function useReveal(ref, deps = []) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return undefined
    const nodes = Array.from(root.querySelectorAll('[data-reveal]:not(.reveal):not(.is-revealed)'))
    if (nodes.length === 0) return undefined

    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-revealed'))
      return undefined
    }

    nodes.forEach((node) => node.classList.add('reveal'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, ...deps])
}

/** Id of the section currently under the reading line. */
export function useActiveSection(ids) {
  const [active, setActive] = useState('')
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key.split('|')
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.scrollY + Math.min(window.innerHeight * 0.34, 240)
      let current = ''
      sectionIds.forEach((id) => {
        const element = document.getElementById(id)
        if (element && element.offsetTop <= line) current = id
      })
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sectionIds[sectionIds.length - 1]
      setActive((previous) => (previous === current ? previous : current))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [key])

  return active
}

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}
