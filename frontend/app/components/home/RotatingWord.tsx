'use client'

import {useEffect, useState} from 'react'

/** Cycles through words with a slide-up entrance and a redrawn underline. */
export default function RotatingWord({
  words,
  interval = 2400,
}: {
  words: string[]
  interval?: number
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const html = document.documentElement
    let timer: number | undefined
    const start = () => {
      timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    }
    // Start cycling only after the loading screen has lifted.
    const observer = new MutationObserver(() => {
      if (html.classList.contains('loaded')) {
        observer.disconnect()
        start()
      }
    })
    if (html.classList.contains('loaded')) start()
    else observer.observe(html, {attributes: true, attributeFilter: ['class']})

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [words.length, interval])

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a))

  return (
    <span className="inline-grid text-brand">
      {/* Invisible sizer reserves the longest word's width so the line never reflows. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {longest}
      </span>
      <span key={index} className="relative col-start-1 row-start-1 justify-self-start">
        <span className="word-in inline-block">{words[index]}</span>
        <svg
          viewBox="0 0 300 16"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full text-sun sm:h-4"
        >
          <path
            d="M3 11c60-7 130-9 200-6 30 1 63 3 94 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={1}
            className="animate-draw"
            style={{'--d': index === 0 ? '700ms' : '250ms'} as React.CSSProperties}
          />
        </svg>
      </span>
    </span>
  )
}
