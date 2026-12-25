'use client'

import {usePathname} from 'next/navigation'
import {useEffect} from 'react'

/** Once revealed, drop the reveal transition so it can't fight hover effects. */
function settle(el: HTMLElement) {
  el.removeAttribute('data-reveal')
  el.style.removeProperty('--d')
}

function reveal(el: HTMLElement) {
  el.classList.add('is-visible')
  el.addEventListener('transitionend', () => settle(el), {once: true})
  // Fallback in case no transition fires (e.g. element is display:none).
  window.setTimeout(() => settle(el), 1600)
}

/**
 * Adds `.is-visible` to `[data-reveal]` elements as they scroll into view.
 * Content stays visible without JS; hiding only starts once this has run.
 */
export default function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'),
    )
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach(settle)
      return
    }

    // Anything already on screen is shown immediately so nothing flickers.
    const pending: HTMLElement[] = []
    for (const el of elements) {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('is-visible')
        settle(el)
      } else {
        pending.push(el)
      }
    }
    document.documentElement.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement)
            observer.unobserve(entry.target)
          }
        }
      },
      {rootMargin: '0px 0px -8% 0px', threshold: 0.12},
    )
    pending.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}
