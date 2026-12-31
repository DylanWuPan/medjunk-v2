import Link from 'next/link'

import {PhoneIcon} from '@/app/components/ui/Icons'
import {business, telHref} from '@/app/lib/site'

export default function CtaBand({
  title = 'Ready to reclaim your space?',
  lead = 'Tell us what needs to go. You’ll get an upfront, per-item quote within 24 hours.',
}: {
  title?: string
  lead?: string
}) {
  return (
    <section className="container py-12 sm:py-16 md:py-24">
      <div
        data-reveal="scale"
        className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-center text-white sm:px-12 md:py-20"
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
          aria-hidden="true"
        >
          <defs>
            <pattern id="cta-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.6" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-dots)" />
        </svg>
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-forest/30 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-white/85">{lead}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/free-quote"
              className="btn bg-forest px-8 py-4 text-white hover:-translate-y-0.5 hover:bg-forest-800"
            >
              Get My Free Quote
            </Link>
            <a
              href={telHref}
              className="btn bg-white px-8 py-4 text-forest hover:-translate-y-0.5 hover:bg-cream"
            >
              <PhoneIcon className="size-5" /> {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
