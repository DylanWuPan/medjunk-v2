import Image from 'next/image'

import QuoteForm from '@/app/components/QuoteForm'
import JsonLd from '@/app/components/ui/JsonLd'
import {CheckIcon, Stars} from '@/app/components/ui/Icons'
import {reviews} from '@/app/lib/reviews'
import {breadcrumbJsonLd, pageMetadata} from '@/app/lib/seo'
import {business} from '@/app/lib/site'
import crewImg from '@/public/images/crew-loaded-truck.jpg'

export const metadata = pageMetadata({
  title: 'Free Junk Removal Quote',
  description:
    'Request a free junk removal quote from Medfield Junk. Tell us what needs to go and get an upfront, per-item price within 24 hours.',
  path: '/free-quote',
})

const perks = [
  'Reply within 24 hours',
  'Upfront, per-item pricing',
  'No obligation, no hidden fees',
  'We do all the lifting',
]

export default function FreeQuotePage() {
  const featured = reviews[0]
  return (
    <section className="relative -mt-16 overflow-hidden bg-sand/60 pt-16 md:-mt-20 md:pt-20">
      <JsonLd data={breadcrumbJsonLd([{name: 'Free Quote', path: '/free-quote'}])} />
      <div className="pointer-events-none absolute -top-32 -left-32 size-[30rem] rounded-full bg-brand/10 blur-3xl" />
      <div className="container relative grid gap-12 py-12 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow animate-rise">Free quote</p>
          <h1
            className="animate-rise mt-3 text-4xl font-bold text-forest sm:text-5xl lg:text-6xl"
            style={{'--d': '80ms'} as React.CSSProperties}
          >
            Let’s get that junk out of your way.
          </h1>
          <ul
            className="animate-rise mt-8 grid gap-3"
            style={{'--d': '160ms'} as React.CSSProperties}
          >
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg font-medium text-forest">
                <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
                  <CheckIcon className="size-4" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <figure
            className="animate-rise mt-10 hidden rounded-3xl bg-white p-6 shadow-card lg:block"
            style={{'--d': '240ms'} as React.CSSProperties}
          >
            <div className="flex items-center gap-4">
              <Image
                src={crewImg}
                alt="Medfield Junk crew with a loaded truck"
                sizes="64px"
                placeholder="blur"
                className="size-16 rounded-2xl object-cover"
              />
              <div>
                <Stars />
                <p className="mt-1 text-sm text-forest/60">
                  {business.googleRating} from {business.reviewCount}+ Google reviews
                </p>
              </div>
            </div>
            <blockquote className="mt-4 line-clamp-4 leading-relaxed text-forest/80">
              “{featured.text}”
            </blockquote>
            <figcaption className="mt-3 font-semibold text-forest">{featured.name}</figcaption>
          </figure>
        </div>
        <div className="animate-rise" style={{'--d': '120ms'} as React.CSSProperties}>
          <QuoteForm heading="Tell us what you need" />
        </div>
      </div>
    </section>
  )
}
