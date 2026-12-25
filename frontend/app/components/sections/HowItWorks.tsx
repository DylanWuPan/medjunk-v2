'use client'

import {useEffect, useRef, useState} from 'react'

import {ChatIcon, TagIcon, TruckIcon} from '@/app/components/ui/Icons'

const steps = [
  {
    icon: ChatIcon,
    title: 'Tell us what’s going',
    body: 'Call, text, or send the quote form. Photos help. We reply within 24 hours.',
  },
  {
    icon: TagIcon,
    title: 'Get an upfront price',
    body: 'We price item by item, so you know the exact total before any work starts.',
  },
  {
    icon: TruckIcon,
    title: 'We haul it away',
    body: 'Our crew does all the lifting and sweeps up after. Usable items get donated.',
  },
]

const STEP_MS = 2600

/**
 * Animated three-step process: steps pop in when scrolled into view, then a little
 * truck drives along the road between them, highlighting each step in turn.
 * Hovering (or focusing) a step jumps straight to it.
 */
export default function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null)
  const [inView, setInView] = useState(false)
  const [active, setActive] = useState(-1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {threshold: 0.35},
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Start the tour shortly after the steps have popped in, then cycle.
  useEffect(() => {
    if (!inView || paused) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const first = window.setTimeout(() => setActive((a) => (a < 0 ? 0 : a)), reduce ? 0 : 900)
    if (reduce) return () => window.clearTimeout(first)
    const timer = window.setInterval(() => setActive((a) => (a + 1) % steps.length), STEP_MS)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(timer)
    }
  }, [inView, paused])

  const progress = Math.max(active, 0) / (steps.length - 1)

  return (
    <ol ref={ref} className="relative grid gap-5 md:grid-cols-3 md:gap-8 md:pt-16">
      {/* The road: dashed track, green fill up to the active step, and a driving truck. */}
      <div
        aria-hidden="true"
        className="absolute top-[6.5rem] right-[16.67%] left-[16.67%] hidden h-0.5 md:block"
      >
        <div
          className={`absolute inset-0 origin-left border-t-2 border-dashed border-brand/30 transition-transform duration-1000 ease-smooth ${
            inView ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
        <div
          className="absolute top-0 left-0 h-0.5 rounded-full bg-brand transition-[width] duration-1000 ease-smooth"
          style={{width: `${progress * 100}%`}}
        />
        <div
          className={`absolute -top-[5.75rem] transition-[left,opacity] duration-1000 ease-smooth ${
            active >= 0 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{left: `${progress * 100}%`}}
        >
          <span className="animate-truck-bounce -ml-5 grid size-10 place-items-center rounded-full bg-sun text-forest shadow-lift">
            <TruckIcon className="size-5" />
          </span>
          <span className="absolute top-10 -ml-1 block size-2 rotate-45 bg-sun" />
        </div>
      </div>

      {steps.map((step, i) => {
        const isActive = active === i
        const isDone = active > i
        return (
          <li
            key={step.title}
            onMouseEnter={() => {
              setPaused(true)
              setActive(i)
            }}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => {
              setPaused(true)
              setActive(i)
            }}
            onBlur={() => setPaused(false)}
            tabIndex={0}
            className={`relative rounded-3xl p-7 outline-none transition-[opacity,transform,background-color,box-shadow] duration-700 ease-smooth md:p-4 md:text-center ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            } ${isActive ? 'bg-white shadow-lift md:bg-transparent md:shadow-none' : 'bg-white/60 md:bg-transparent'}`}
            style={{transitionDelay: inView && active < 0 ? `${i * 180}ms` : '0ms'}}
          >
            <div className="relative flex items-center gap-4 md:flex-col">
              <span
                className={`relative grid size-20 shrink-0 place-items-center rounded-full ring-8 ring-cream transition-all duration-500 ease-smooth ${
                  isActive
                    ? 'scale-110 bg-brand text-white shadow-[0_16px_40px_-12px_rgb(3_169_106/0.7)]'
                    : isDone
                      ? 'bg-brand-light text-brand-dark shadow-card'
                      : 'bg-white text-brand shadow-lift'
                }`}
              >
                {isActive && (
                  <span className="animate-ping-soft absolute inset-0 rounded-full bg-brand/40" />
                )}
                <step.icon className={`relative size-8 ${isActive ? 'animate-wiggle' : ''}`} />
                <span
                  className={`absolute -top-1 -right-1 grid size-7 place-items-center rounded-full font-display text-sm font-bold transition-colors duration-500 ${
                    isActive ? 'bg-sun text-forest' : 'bg-forest text-white'
                  }`}
                >
                  {i + 1}
                </span>
              </span>
              <h3
                className={`text-xl font-bold transition-colors duration-500 md:mt-4 md:text-2xl ${
                  isActive ? 'text-brand-dark' : 'text-forest'
                }`}
              >
                {step.title}
              </h3>
            </div>
            <p className="mt-3 leading-relaxed text-forest/70 md:mx-auto md:max-w-xs">
              {step.body}
            </p>
          </li>
        )
      })}
    </ol>
  )
}
