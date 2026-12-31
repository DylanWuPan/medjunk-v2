import Image from 'next/image'
import Link from 'next/link'

import CtaBand from '@/app/components/sections/CtaBand'
import FaqList from '@/app/components/sections/FaqList'
import PageHeader from '@/app/components/sections/PageHeader'
import SectionHeading from '@/app/components/sections/SectionHeading'
import {MailIcon, PhoneIcon, ShieldIcon, TagIcon, TruckIcon} from '@/app/components/ui/Icons'
import {faqs} from '@/app/lib/faqs'
import {pageMetadata} from '@/app/lib/seo'
import {business, mailHref, telHref} from '@/app/lib/site'
import crewImg from '@/public/images/crew-loaded-truck.jpg'

export const metadata = pageMetadata({
  title: 'Junk Removal Pricing',
  description:
    'How Medfield Junk prices junk removal: clear per-item quotes, no hidden fees, and free in-person estimates for larger cleanouts across Eastern Massachusetts.',
  path: '/pricing',
})

const principles = [
  {
    icon: TagIcon,
    title: 'Priced per item',
    body: 'We price each item on its size, weight, and disposal needs, never a vague “fraction of a truck.”',
  },
  {
    icon: ShieldIcon,
    title: 'Quote before work',
    body: 'You get a clear total up front. What we quote is what you pay, with no surprise fees on the bill.',
  },
  {
    icon: TruckIcon,
    title: 'Labor included',
    body: 'Lifting, loading, hauling, and sweep-up are all included. You don’t move a thing.',
  },
]

const pricingFaqs = faqs.filter((f) => /cost|price/i.test(f.q))

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple, upfront pricing"
        lead="We look at what you need gone, price each item individually, and give you a number before any work begins. No surprises."
        crumbs={[{name: 'Pricing', path: '/pricing'}]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/free-quote" className="btn btn-primary">
            Get a Free Quote
          </Link>
          <a href={telHref} className="btn btn-light">
            <PhoneIcon className="size-4" /> {business.phoneDisplay}
          </a>
        </div>
      </PageHeader>

      <section className="container grid items-center gap-12 py-12 sm:py-16 md:py-24 lg:grid-cols-2">
        <div className="grid gap-5">
          {principles.map((p, i) => (
            <div
              key={p.title}
              data-reveal="left"
              style={{'--d': `${i * 100}ms`} as React.CSSProperties}
              className="flex gap-5 rounded-3xl bg-white p-6 shadow-card"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand-dark">
                <p.icon className="size-6" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-forest">{p.title}</h2>
                <p className="mt-1.5 leading-relaxed text-forest/70">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div
          data-reveal="right"
          className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift"
        >
          <Image
            src={crewImg}
            alt="Medfield Junk crew in front of a loaded junk removal truck"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </section>

      <section className="border-y border-forest/10 bg-sand/60 py-12 sm:py-16 md:py-24">
        <div className="container">
          <SectionHeading eyebrow="Get your number" title="Three easy ways to get a quote" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Call or text',
                body: 'Tell us what you’ve got and we’ll give you a price fast. Photos help!',
                action: (
                  <a href={telHref} className="btn btn-light w-full">
                    <PhoneIcon className="size-4" /> {business.phoneDisplay}
                  </a>
                ),
              },
              {
                title: 'Online form',
                body: 'Fill out a 1-minute form and we’ll reply with your quote within 24 hours.',
                action: (
                  <Link href="/free-quote" className="btn btn-primary w-full">
                    Get a Free Quote
                  </Link>
                ),
                featured: true,
              },
              {
                title: 'In-person estimate',
                body: 'For bigger cleanouts we’ll walk through with you and quote on the spot.',
                action: (
                  <a href={mailHref} className="btn btn-light w-full">
                    <MailIcon className="size-4" /> Email us
                  </a>
                ),
              },
            ].map((c, i) => (
              <div
                key={c.title}
                data-reveal
                style={{'--d': `${i * 100}ms`} as React.CSSProperties}
                className={`flex flex-col rounded-3xl p-7 shadow-card lift ${
                  c.featured ? 'bg-forest text-white' : 'bg-white'
                }`}
              >
                <h3 className={`text-2xl font-bold ${c.featured ? 'text-white' : 'text-forest'}`}>
                  {c.title}
                </h3>
                <p
                  className={`mt-2 mb-6 flex-1 ${c.featured ? 'text-white/75' : 'text-forest/70'}`}
                >
                  {c.body}
                </p>
                {c.action}
              </div>
            ))}
          </div>
        </div>
      </section>

      {pricingFaqs.length > 0 && (
        <section className="container max-w-3xl py-12 sm:py-16 md:py-24">
          <SectionHeading eyebrow="Pricing FAQs" title="Common pricing questions" />
          <div data-reveal className="mt-10">
            <FaqList faqs={pricingFaqs} />
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
