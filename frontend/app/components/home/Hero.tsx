import Image from 'next/image'
import Link from 'next/link'

import RotatingWord from '@/app/components/home/RotatingWord'
import TiltWindow from '@/app/components/home/TiltWindow'
import {ArrowRightIcon, PhoneIcon, Stars, TruckIcon} from '@/app/components/ui/Icons'
import {reviews} from '@/app/lib/reviews'
import {business, telHref} from '@/app/lib/site'
import heroImg from '@/public/images/hero-truck.jpg'

const d = (ms: number) => ({'--d': `${ms}ms`}) as React.CSSProperties

function SpinBadge() {
  return (
    <div className="relative grid size-24 place-items-center rounded-full bg-forest text-white shadow-lift sm:size-32">
      <svg
        viewBox="0 0 100 100"
        className="animate-spin-slow absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-white font-display text-[8.5px] font-bold uppercase">
          <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">
            Free quotes • Local crew • Medfield •
          </textPath>
        </text>
      </svg>
      <span className="grid size-10 place-items-center rounded-full bg-brand sm:size-12">
        <TruckIcon className="size-5 sm:size-6" />
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative isolate -mt-16 overflow-hidden md:-mt-20">
      {/* Backdrop: soft blobs + dot grid */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="animate-drift absolute -top-32 right-[8%] size-80 sm:size-[34rem] rounded-full bg-brand/15 blur-3xl" />
        <div
          className="animate-drift absolute bottom-0 -left-40 size-72 sm:size-[28rem] rounded-full bg-sun/25 blur-3xl"
          style={{animationDelay: '-6s'}}
        />
        <svg className="absolute inset-0 h-full w-full text-forest/[0.07]">
          <defs>
            <pattern id="hero-dots" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>
      </div>

      <div className="container grid gap-10 pt-24 pb-14 sm:gap-14 sm:pt-28 sm:pb-16 md:pt-36 lg:min-h-[min(100svh,58rem)] lg:grid-cols-12 lg:gap-8 lg:pb-24">
        {/* Left column: headline up top, actions anchored below */}
        <div className="flex flex-col justify-between gap-6 sm:gap-12 lg:col-span-7 lg:py-6">
          <div>
            <p className="animate-rise inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest shadow-card">
              <span className="relative flex size-2.5">
                <span className="animate-ping-soft absolute inset-0 rounded-full bg-brand" />
                <span className="relative size-2.5 rounded-full bg-brand" />
              </span>
              Locally owned in Medfield, MA
            </p>

            <h1
              className="animate-rise mt-5 text-[2.6rem] leading-[1.04] sm:mt-7 font-extrabold text-forest sm:text-7xl xl:text-[5.25rem]"
              style={d(80)}
            >
              Junk removal
              <br />
              for your{' '}
              <span className="whitespace-nowrap">
                <RotatingWord words={['garage', 'basement', 'attic', 'backyard', 'office']} />
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 sm:gap-y-8">
            <div className="animate-rise max-w-md" style={d(200)}>
              <p className="text-[1.05rem] leading-relaxed text-forest/75 sm:text-lg md:text-xl">
                Friendly, upfront-priced hauling by your Medfield neighbors. We lift, load, sweep
                up, and donate what we can.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row">
                <Link
                  href="/free-quote"
                  className="btn btn-primary group px-7 py-3.5 text-base sm:py-4 sm:text-lg"
                >
                  Get a Free Quote
                  <ArrowRightIcon className="size-5 transition-transform duration-500 ease-smooth group-hover:translate-x-1" />
                </Link>
                <a
                  href={telHref}
                  className="btn btn-light px-7 py-3.5 text-base sm:py-4 sm:text-lg"
                >
                  <PhoneIcon className="size-5" /> {business.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-rise group flex shrink-0 items-center gap-3"
              style={d(320)}
            >
              <span className="flex -space-x-2.5">
                {reviews.slice(0, 4).map((r, i) => (
                  <span
                    key={r.name}
                    className="grid size-10 place-items-center rounded-full bg-brand-light font-display text-xs font-bold text-brand-dark ring-3 ring-cream transition-transform duration-500 ease-smooth group-hover:-translate-y-1"
                    style={{transitionDelay: `${i * 50}ms`}}
                  >
                    {r.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </span>
                ))}
              </span>
              <span className="text-sm leading-tight whitespace-nowrap">
                <Stars />
                <span className="mt-0.5 block text-forest/60">
                  <strong className="text-forest">{business.googleRating}</strong> ·{' '}
                  {business.reviewCount}+ Google reviews
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Right column: arched photo window */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
          <TiltWindow className="h-full">
            <div className="animate-window relative aspect-[1/1] h-full overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-forest shadow-lift ring-[6px] ring-white sm:aspect-[4/5] sm:ring-8 lg:aspect-auto lg:min-h-[34rem]">
              <Image
                src={heroImg}
                alt="Medfield Junk crew member standing beside the company dump truck"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, 90vw"
                placeholder="blur"
                className="animate-settle object-cover object-[66%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent" />
            </div>
          </TiltWindow>

          <div
            className="animate-pop absolute -right-1 -bottom-6 z-10 sm:-right-6 sm:-bottom-8 lg:-right-3 2xl:-right-8"
            style={d(1500)}
          >
            <SpinBadge />
          </div>
        </div>
      </div>
    </section>
  )
}
