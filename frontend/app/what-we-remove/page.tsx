import Image from 'next/image'
import Link from 'next/link'

import CtaBand from '@/app/components/sections/CtaBand'
import PageHeader from '@/app/components/sections/PageHeader'
import {CheckIcon, PhoneIcon} from '@/app/components/ui/Icons'
import {pageMetadata} from '@/app/lib/seo'
import {business, services, telHref} from '@/app/lib/site'

export const metadata = pageMetadata({
  title: 'What We Remove',
  description:
    'Medfield Junk removes furniture, mattresses, appliances, electronics, yard debris, construction debris, full cleanouts, and general clutter across Eastern Massachusetts.',
  path: '/what-we-remove',
})

export default function WhatWeRemovePage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What we remove"
        lead={
          <>
            Just about everything from homes, garages, basements, and estates. Not sure if we take
            something? Call or text{' '}
            <a
              href={telHref}
              className="font-semibold text-brand-dark underline-offset-4 hover:underline"
            >
              {business.phoneDisplay}
            </a>
            . We’re happy to help.
          </>
        }
        crumbs={[{name: 'What We Remove', path: '/what-we-remove'}]}
      >
        <ul className="flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-forest shadow-card transition-all duration-500 ease-smooth hover:-translate-y-0.5 hover:bg-forest hover:text-white"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="container space-y-20 py-12 sm:py-16 md:space-y-28 md:py-24">
        {services.map((s, i) => {
          const flip = i % 2 === 1
          return (
            <section
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-14"
            >
              <div
                data-reveal={flip ? 'right' : 'left'}
                className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift ${flip ? 'md:order-2' : ''}`}
              >
                <Image
                  src={s.image}
                  alt={`${s.title} removal by Medfield Junk`}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 ease-out-expo hover:scale-105"
                />
              </div>
              <div data-reveal style={{'--d': '120ms'} as React.CSSProperties}>
                <span className="font-display text-sm font-bold text-brand">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-2 text-3xl font-bold text-forest sm:text-4xl">
                  {s.title} removal
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-forest/75">{s.items}</p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark">
                  <CheckIcon className="size-4" strokeWidth={3} /> {s.note}
                </p>
              </div>
            </section>
          )
        })}
      </div>

      <section className="container">
        <div
          data-reveal
          className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-card md:flex-row md:justify-between md:text-left"
        >
          <div>
            <h2 className="text-2xl font-bold text-forest">Don’t see your item?</h2>
            <p className="mt-1 text-forest/70">
              Hot tubs, pianos, exercise equipment… ask us. The answer is usually yes.
            </p>
          </div>
          <div className="flex gap-3">
            <a href={telHref} className="btn btn-light">
              <PhoneIcon className="size-4" /> Call us
            </a>
            <Link href="/free-quote" className="btn btn-primary">
              Free Quote
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
