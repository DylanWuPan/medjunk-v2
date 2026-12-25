import Image from 'next/image'
import Link from 'next/link'

import {MailIcon, PhoneIcon, PinIcon, socialIcons} from '@/app/components/ui/Icons'
import {business, mailHref, navLinks, socials, telHref, townFromPageName} from '@/app/lib/site'
import logo from '@/public/images/logo.jpg'
import {sanityFetch} from '@/sanity/lib/live'
import {townPagesQuery} from '@/sanity/lib/queries'

export default async function Footer() {
  const {data: towns} = await sanityFetch({query: townPagesQuery, stega: false})

  return (
    <footer className="relative overflow-hidden bg-forest text-white/75">
      <div className="pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full bg-brand/15 blur-3xl" />

      <div className="container relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1.6fr] lg:gap-14 lg:py-20">
        <div className="space-y-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src={logo} alt="" width={56} height={56} className="size-14 rounded-2xl" />
            <span className="font-display text-2xl font-bold text-white">Medfield Junk</span>
          </Link>
          <p className="max-w-sm leading-relaxed">
            Local, student-run junk removal based in Medfield, MA. Upfront pricing, careful crews,
            and we donate and recycle whatever we can.
          </p>
          <ul className="space-y-3 text-white">
            <li>
              <a href={telHref} className="inline-flex items-center gap-3 hover:text-brand">
                <PhoneIcon className="size-4 text-brand" /> {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailHref} className="inline-flex items-center gap-3 hover:text-brand">
                <MailIcon className="size-4 text-brand" /> {business.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <PinIcon className="size-4 text-brand" /> Medfield, MA 02052
            </li>
          </ul>
          <div className="flex gap-2 pt-1">
            {socials.map((s) => {
              const Icon = socialIcons[s.name]
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Medfield Junk on ${s.name}`}
                  className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-500 ease-smooth hover:-translate-y-0.5 hover:bg-brand"
                >
                  <Icon className="size-[18px]" />
                </a>
              )
            })}
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold text-white">Company</h2>
          <ul className="mt-4 grid gap-2.5">
            {[
              ...navLinks,
              {href: '/free-quote', label: 'Free Quote'},
              {href: '/blog', label: 'Blog'},
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="font-display text-lg font-semibold text-white">Service Areas</h2>
          {towns.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-x-1 gap-y-1.5 text-sm leading-relaxed">
              {towns.map((town, i) => (
                <li key={town.slug} className="flex items-center gap-1">
                  <Link href={`/${town.slug}`} className="transition-colors hover:text-white">
                    {townFromPageName(town.name)}
                  </Link>
                  {i < towns.length - 1 && (
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm">Medfield and towns across Eastern Massachusetts.</p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 pb-24 text-sm sm:flex-row sm:justify-between md:pb-6">
          <p>© {new Date().getFullYear()} Medfield Junk. All rights reserved.</p>
          <p>Proudly local to Medfield, Massachusetts.</p>
        </div>
      </div>
    </footer>
  )
}
