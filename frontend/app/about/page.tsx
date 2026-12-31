import Image from 'next/image'

import CtaBand from '@/app/components/sections/CtaBand'
import PageHeader from '@/app/components/sections/PageHeader'
import SectionHeading from '@/app/components/sections/SectionHeading'
import {HeartIcon, RecycleIcon, TruckIcon} from '@/app/components/ui/Icons'
import {pageMetadata} from '@/app/lib/seo'
import foundersImg from '@/public/images/founders.jpg'
import givingBackImg from '@/public/images/giving-back.jpg'
import heroImg from '@/public/images/hero-truck.jpg'
import summerImg from '@/public/images/summer-2024.jpg'
import declanImg from '@/public/images/team/declan.jpg'
import rowanImg from '@/public/images/team/rowan.jpg'
import trailerImg from '@/public/images/trailer-build.jpg'

export const metadata = pageMetadata({
  title: 'About Us',
  description:
    'Meet Medfield Junk: a student-run, locally owned junk removal company that grew from borrowed trucks in 2024 to serving towns across Eastern Massachusetts.',
  path: '/about',
})

const timeline = [
  {
    when: 'Summer 2024',
    title: 'Borrowed trucks & big dreams',
    body: 'Rowan and Declan start hauling junk around Medfield, and build a real customer base on hustle alone.',
    image: summerImg,
  },
  {
    when: 'Summer 2025',
    title: 'A trailer built from scratch',
    body: 'Jack, James, and Shaun turn a bare utility frame into a rock-solid mobile dumpster, all by hand.',
    image: trailerImg,
  },
  {
    when: 'Today',
    title: 'A Ford F-550 & scaling up',
    body: 'A real dump truck, a growing crew, and customers across Eastern Massachusetts.',
    image: heroImg,
  },
]

const values = [
  {
    icon: HeartIcon,
    title: 'Local & proud',
    body: 'Built in Medfield, serving Eastern MA. We’re your neighbors, not a franchise.',
  },
  {
    icon: TruckIcon,
    title: 'Whatever it takes',
    body: 'From borrowed trucks to a custom trailer to a dump truck, we figure it out.',
  },
  {
    icon: RecycleIcon,
    title: 'Responsible removal',
    body: 'We donate and recycle what we can, keeping as much as possible out of landfills.',
  },
]

const founders = [
  {
    name: 'Rowan Tracey',
    role: 'Co-Founder',
    bio: 'Wesleyan University ’29 student-athlete.',
    image: rowanImg,
  },
  {
    name: 'Declan Bligh',
    role: 'Co-Founder',
    bio: 'Harvard University ’30 student-athlete.',
    image: declanImg,
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="From backyard to business"
        lead="Medfield Junk is a team of high school and college students on a mission to build something real, do great work for our neighbors, and give back to the community."
        crumbs={[{name: 'About', path: '/about'}]}
      />

      {/* Timeline */}
      <section className="container py-12 sm:py-16 md:py-24">
        <SectionHeading eyebrow="Our journey" title="How we got here" />
        <ol className="relative mt-14 grid gap-8 md:grid-cols-3">
          {timeline.map((t, i) => (
            <li key={t.when} data-reveal style={{'--d': `${i * 120}ms`} as React.CSSProperties}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src={t.image}
                  alt={`${t.when}: ${t.title}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-sun px-3 py-1 font-display text-sm font-bold text-forest">
                  {t.when}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-forest">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-forest/70">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Story */}
      <section className="border-y border-forest/10 bg-sand/60 py-12 sm:py-16 md:py-24">
        <div className="container grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div
            data-reveal="left"
            className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[2rem] bg-white shadow-lift lg:sticky lg:top-28"
          >
            <Image
              src={foundersImg}
              alt="Medfield Junk co-founders Declan Bligh and Rowan Tracey"
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              placeholder="blur"
              className="object-cover object-top"
            />
          </div>
          <div data-reveal="right">
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-3xl font-bold text-forest sm:text-4xl">
              It started with a football in the backyard
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-forest/75">
              <p>
                Rowan and Declan were tossing a football around in the summer of 2024 when they
                decided they’d had enough of farming. “We’ve done enough work in the dirt and
                grime,” they figured, “so let’s go deal with trash.” The first summer ran on
                borrowed trucks and a lot of hustle. It wasn’t huge, but they built a real customer
                base, proved the idea worked, and got people excited about what they were doing.
              </p>
              <p>
                Going into summer 2025, the team knew it was time to level up. They bought a utility
                trailer (just the frame), and Jack, James, and Shaun built it from the ground up
                into an incredibly solid mobile dumpster. Everything by hand, everything from
                scratch. That trailer changed the trajectory of the company, and summer 2025 was the
                biggest yet.
              </p>
              <p>
                This past winter, the team bought a Ford F-550 dump truck, and operations are
                scaling to the max. What started in the hallways of Medfield High School and Roxbury
                Latin has grown into a real company serving communities across Eastern
                Massachusetts. The people showing up to your home are the same people who built this
                thing, and they’re proud of what Medfield Junk has become.
              </p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {founders.map((f) => (
                <li
                  key={f.name}
                  className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-card"
                >
                  <Image
                    src={f.image}
                    alt={f.name}
                    width={64}
                    height={64}
                    className="size-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display text-lg font-bold text-forest">{f.name}</p>
                    <p className="text-xs font-semibold tracking-wider text-brand-dark uppercase">
                      {f.role}
                    </p>
                    <p className="text-sm text-forest/60">{f.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container py-12 sm:py-16 md:py-24">
        <SectionHeading eyebrow="What drives us" title="Our values" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <div
              key={v.title}
              data-reveal
              style={{'--d': `${i * 100}ms`} as React.CSSProperties}
              className="rounded-3xl bg-white p-7 shadow-card lift"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-light text-brand-dark">
                <v.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-forest">{v.title}</h3>
              <p className="mt-2 leading-relaxed text-forest/70">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Giving back */}
      <section className="container">
        <div
          data-reveal="scale"
          className="grid overflow-hidden rounded-[2rem] bg-forest text-white md:grid-cols-2"
        >
          <div className="p-8 sm:p-12">
            <p className="eyebrow text-brand">Giving back</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Keeping good stuff in the community
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Every job, we set aside usable furniture and household items for local donation
              partners. When you hire Medfield Junk, you’re supporting local students and helping
              neighbors in need.
            </p>
          </div>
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
        </div>
      </section>

      <CtaBand title="Ready to clear the clutter?" />
    </>
  )
}
