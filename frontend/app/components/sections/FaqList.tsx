'use client'

import Link from 'next/link'
import {useState} from 'react'

import {business, telHref} from '@/app/lib/site'

type Faq = {q: string; a: string}

/** Deterministic ids (same on server and client), derived from the question text. */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)

/**
 * Accordion. Answers are always in the HTML (crawlable); closed panels collapse
 * via a grid-rows transition so open/close animates smoothly in every browser.
 */
export default function FaqList({faqs}: {faqs: readonly Faq[]}) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-forest/10 rounded-3xl bg-white px-5 shadow-card sm:px-8">
      {faqs.map((item, i) => {
        const isOpen = open === i
        const slug = slugify(item.q)
        const panelId = `faq-${slug}`
        const buttonId = `faq-${slug}-q`
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-forest transition-colors duration-300 hover:text-brand-dark"
              >
                {item.q}
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                    isOpen
                      ? 'rotate-180 bg-brand text-white'
                      : 'bg-brand-light text-brand-dark group-hover:bg-brand/20'
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="pb-6 leading-relaxed text-forest/75">
                  <p>{item.a}</p>
                  {item.a.includes('(617)') && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a href={telHref} className="btn btn-light px-4 py-2 text-sm">
                        Call {business.phoneDisplay}
                      </a>
                      <Link href="/free-quote" className="btn btn-primary px-4 py-2 text-sm">
                        Get a Free Quote
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
