import Image from 'next/image'
import Link from 'next/link'
import {PortableText} from 'next-sanity'

import Hero from '@/app/components/home/Hero'
import CtaBand from '@/app/components/sections/CtaBand'
import FaqList from '@/app/components/sections/FaqList'
import HowItWorks from '@/app/components/sections/HowItWorks'
import Reviews from '@/app/components/sections/Reviews'
import SectionHeading from '@/app/components/sections/SectionHeading'
import ServicesGrid from '@/app/components/sections/ServicesGrid'
import TownGrid from '@/app/components/sections/TownGrid'
import CountUp from '@/app/components/ui/CountUp'
import {ArrowRightIcon, CheckIcon, HeartIcon} from '@/app/components/ui/Icons'
import {faqs} from '@/app/lib/faqs'
import {pageMetadata} from '@/app/lib/seo'
import {business, telHref} from '@/app/lib/site'
import foundersImg from '@/public/images/founders.jpg'
import givingBackImg from '@/public/images/giving-back.jpg'
import {sanityFetch} from '@/sanity/lib/live'
import {settingsQuery, townPagesQuery} from '@/sanity/lib/queries'
import {dataAttr} from '@/sanity/lib/utils'

export const metadata = pageMetadata({
  title: 'Medfield Junk | Junk Removal in Medfield & Eastern MA',
  description:
    'Local junk removal in Medfield, MA and nearby towns. Furniture, mattresses, appliances, yard waste and full cleanouts. Upfront per-item pricing and quotes within 24 hours.',
  path: '/',
  absoluteTitle: true,
})

const d = (ms: number) => ({'--d': `${ms}ms`}) as React.CSSProperties

export default async function HomePage() {
  const [{data: settings}, {data: towns}] = await Promise.all([
    sanityFetch({query: settingsQuery}),
    sanityFetch({query: townPagesQuery}),
  ])

  return (
    <>
      <Hero />

      {/* ───────────── Stats ───────────── */}
      <section aria-label="Medfield Junk at a glance" className="bg-forest">
        <div className="container">
          <dl className="grid grid-cols-2 border-t border-white/10 text-center md:grid-cols-4">
            {[
              {
                value: (
                  <>
                    <CountUp value={towns.length || 35} />+
                  </>
                ),
                label: 'Towns served',
              },
              {
                value: (
                  <>
                    <CountUp value={5} decimals={1} />★
                  </>
                ),
                label: 'Google rating',
              },
              {
                value: (
                  <>
                    <CountUp value={24} /> hr
                  </>
                ),
                label: 'Quote turnaround',
              },
              {value: <CountUp value={2024} duration={1800} />, label: 'Started in Medfield'},
            ].map((stat, i) => (
              <div
                key={stat.label}
                data-reveal
                style={d(i * 90)}
                className="flex flex-col-reverse px-4 py-6 sm:py-8 md:py-10"
              >
                <dt className="mt-1 text-sm text-white/60">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Services ───────────── */}
      <section className="container py-14 sm:py-20 md:py-28">
        <SectionHeading
          eyebrow="What we haul"
          title="If it’s junk, we take it"
          lead="From a single couch to a whole-house cleanout. Not sure about an item? Just ask, because the answer is usually yes."
        />
        <div className="mt-12">
          <ServicesGrid />
        </div>
        <div data-reveal className="mt-10 text-center">
          <Link href="/what-we-remove" className="btn btn-light">
            See everything we remove <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section className="border-y border-forest/10 bg-sand/60 py-14 sm:py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps to a clutter-free space"
            lead="No vague truckload estimates and no surprise fees. You’ll know the price before we lift a thing."
          />
          <div className="mt-14">
            <HowItWorks />
          </div>
          <div data-reveal className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/free-quote" className="btn btn-primary">
              Start my quote
            </Link>
            <Link href="/pricing" className="btn btn-light">
              How our pricing works
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Local story ───────────── */}
      <section className="container grid items-center gap-12 py-14 sm:py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="left" className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-lift">
            <Image
              src={foundersImg}
              alt="Medfield Junk co-founders Declan Bligh and Rowan Tracey"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              placeholder="blur"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div data-reveal="right">
          <p className="eyebrow">Local &amp; proud</p>
          <h2 className="mt-3 text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Started in a Medfield backyard. Still run by locals.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-forest/75">
            {settings?.description ? (
              <div
                data-sanity={dataAttr({
                  id: settings._id,
                  type: 'settings',
                  path: 'description',
                }).toString()}
              >
                <PortableText value={settings.description} />
              </div>
            ) : null}
            <p>
              Co-founders Rowan Tracey and Declan Bligh grew Medfield Junk from borrowed trucks to a
              hand-built trailer to a Ford F-550. The crew that shows up at your door is the same
              hard-working, local team that built this business.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              'Locally owned, not a franchise',
              'Careful with your home and walls',
              'Same-week scheduling',
              'Donations to local charities',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 font-medium text-forest">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <CheckIcon className="size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-brand-dark"
          >
            Read our story
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* ───────────── Giving back ───────────── */}
      <section className="container pb-4">
        <div
          data-reveal="scale"
          className="grid overflow-hidden rounded-[2rem] bg-forest text-white md:grid-cols-2"
        >
          <div className="relative min-h-64">
            <Image
              src={givingBackImg}
              alt="Medfield Junk team presenting a donation to a local furniture bank"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div className="p-8 sm:p-12">
            <span className="grid size-12 place-items-center rounded-full bg-brand/20 text-brand">
              <HeartIcon className="size-6" />
            </span>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              Your old stuff, someone’s new start
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Before anything heads to a landfill, we sort it. Usable furniture and household goods
              go to local donation partners, recyclables get recycled, and the rest is disposed of
              responsibly.
            </p>
          </div>
        </div>
      </section>

      <Reviews />

      {/* ───────────── Service areas ───────────── */}
      {towns.length > 0 && (
        <section
          id="service-areas"
          className="scroll-mt-24 border-y border-forest/10 bg-sand/60 py-14 sm:py-20 md:py-28"
        >
          <div className="container">
            <SectionHeading
              eyebrow="Service areas"
              title="Proudly serving Eastern Massachusetts"
              lead={`Based in Medfield and hauling junk in ${towns.length}+ nearby towns. Don’t see yours? Give us a call, because we probably still come to you.`}
            />
            <div className="mx-auto mt-12 max-w-5xl">
              <TownGrid towns={towns} />
            </div>
          </div>
        </section>
      )}

      {/* ───────────── FAQ ───────────── */}
      <section className="container grid items-center gap-12 py-14 sm:py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <div data-reveal>
          <p className="eyebrow">Good questions</p>
          <h2 className="mt-3 text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-forest/70">
            Can’t find what you’re looking for? Call or text us at{' '}
            <a
              href={telHref}
              className="font-semibold text-brand-dark underline-offset-4 hover:underline"
            >
              {business.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <div data-reveal style={d(120)}>
          <FaqList faqs={faqs.slice(0, 5)} />
          <div className="mt-6 text-center">
            <Link href="/faqs" className="btn btn-light">
              See all FAQs <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
