import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'

import PageBuilderPage from '@/app/components/PageBuilder'
import CtaBand from '@/app/components/sections/CtaBand'
import HowItWorks from '@/app/components/sections/HowItWorks'
import PageHeader from '@/app/components/sections/PageHeader'
import Reviews from '@/app/components/sections/Reviews'
import SectionHeading from '@/app/components/sections/SectionHeading'
import ServicesGrid from '@/app/components/sections/ServicesGrid'
import TownGrid from '@/app/components/sections/TownGrid'
import JsonLd from '@/app/components/ui/JsonLd'
import {CheckIcon, PhoneIcon} from '@/app/components/ui/Icons'
import {pageMetadata, serviceJsonLd} from '@/app/lib/seo'
import {business, telHref, townFromPageName} from '@/app/lib/site'
import trailerImg from '@/public/images/trailer-fall.jpg'
import {GetPageQueryResult} from '@/sanity.types'
import {sanityFetch} from '@/sanity/lib/live'
import {getPageQuery, pagesSlugs, townPagesQuery} from '@/sanity/lib/queries'

type Props = {params: Promise<{slug: string}>}

export async function generateStaticParams() {
  const {data} = await sanityFetch({query: pagesSlugs, perspective: 'published', stega: false})
  return data
}

function describe(page: NonNullable<GetPageQueryResult>, town: string) {
  return (
    page.subheading ||
    `Fast, friendly junk removal in ${town}, MA. Furniture, appliances, mattresses, yard waste and full cleanouts with upfront per-item pricing from Medfield Junk.`
  )
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const {data: page} = await sanityFetch({query: getPageQuery, params, stega: false})
  if (!page) return {}
  const town = townFromPageName(page.name)
  return pageMetadata({
    title: page.heading || `Junk Removal in ${town}, MA`,
    description: describe(page, town),
    path: `/${params.slug}`,
  })
}

export default async function Page(props: Props) {
  const params = await props.params
  const [{data: page}, {data: towns}] = await Promise.all([
    sanityFetch({query: getPageQuery, params}),
    sanityFetch({query: townPagesQuery}),
  ])

  if (!page?._id) notFound()

  const town = townFromPageName(page.name) || 'your town'
  const path = `/${params.slug}`
  const isTown = params.slug.endsWith('-junk-removal')

  return (
    <>
      {isTown && <JsonLd data={serviceJsonLd({town, path})} />}

      <PageHeader
        eyebrow={isTown ? `Serving ${town}, MA` : 'Medfield Junk'}
        title={page.heading || page.name}
        lead={describe(page, town)}
        crumbs={
          isTown
            ? [
                {name: 'Service Areas', path: '/#service-areas'},
                {name: town, path},
              ]
            : [{name: page.name || page.heading || '', path}]
        }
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

      <section className="container grid gap-12 py-12 sm:py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div data-reveal>
          <PageBuilderPage page={page} />
        </div>
        <aside data-reveal="right" className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-lift">
            <div className="relative aspect-[4/3]">
              <Image
                src={trailerImg}
                alt={`Medfield Junk truck and trailer ready for a job in ${town}`}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-forest">Junk gone in {town}, fast</h2>
              <ul className="mt-4 grid gap-2.5">
                {[
                  'Quotes within 24 hours',
                  'Upfront, per-item pricing',
                  'Same-week scheduling',
                  'We donate & recycle',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-forest/80">
                    <CheckIcon className="size-4 text-brand" strokeWidth={3} /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-2.5">
                <Link href="/free-quote" className="btn btn-primary">
                  Get a Free Quote
                </Link>
                <a href={telHref} className="btn btn-light">
                  <PhoneIcon className="size-4" /> Call or text
                </a>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="border-y border-forest/10 bg-sand/60 py-12 sm:py-16 md:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="What we haul"
            title={isTown ? `What we remove in ${town}` : 'What we remove'}
          />
          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>

      <section className="container py-12 sm:py-16 md:py-24">
        <SectionHeading eyebrow="How it works" title="Booking takes two minutes" />
        <div className="mt-14">
          <HowItWorks />
        </div>
      </section>

      <Reviews />

      {towns.length > 1 && (
        <section className="border-t border-forest/10 bg-sand/60 py-12 sm:py-16 md:py-24">
          <div className="container">
            <SectionHeading
              eyebrow="Nearby"
              title={isTown ? `We also serve towns near ${town}` : 'Towns we serve'}
            />
            <div className="mx-auto mt-10 max-w-5xl">
              <TownGrid towns={towns} currentSlug={params.slug} />
            </div>
          </div>
        </section>
      )}

      <CtaBand title={isTown ? `Need junk gone in ${town}?` : undefined} />
    </>
  )
}
