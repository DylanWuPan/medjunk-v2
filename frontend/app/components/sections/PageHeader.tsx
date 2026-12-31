import Link from 'next/link'

import JsonLd from '@/app/components/ui/JsonLd'
import {breadcrumbJsonLd} from '@/app/lib/seo'

/** Consistent page intro: breadcrumbs, eyebrow, H1 and lead paragraph. */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  crumbs: {name: string; path: string}[]
  children?: React.ReactNode
}) {
  return (
    <section className="relative -mt-16 overflow-hidden border-b border-forest/10 bg-sand/60 pt-16 md:-mt-20 md:pt-20">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="container relative py-10 sm:py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="animate-rise text-sm text-forest/60">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-forest">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-forest">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-forest">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <p className="eyebrow animate-rise" style={{'--d': '60ms'} as React.CSSProperties}>
              {eyebrow}
            </p>
          )}
          <h1
            className="animate-rise mt-3 text-4xl font-bold text-forest sm:text-5xl lg:text-6xl"
            style={{'--d': '120ms'} as React.CSSProperties}
          >
            {title}
          </h1>
          {lead && (
            <div
              className="animate-rise mt-5 text-lg leading-relaxed text-forest/75 md:text-xl"
              style={{'--d': '200ms'} as React.CSSProperties}
            >
              {lead}
            </div>
          )}
          {children && (
            <div className="animate-rise mt-8" style={{'--d': '280ms'} as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
