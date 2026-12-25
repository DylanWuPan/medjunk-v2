import Image from 'next/image'
import Link from 'next/link'

import {ArrowUpRightIcon} from '@/app/components/ui/Icons'
import {services} from '@/app/lib/site'

export default function ServicesGrid({limit}: {limit?: number}) {
  const list = limit ? services.slice(0, limit) : services
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {list.map((s, i) => (
        <li key={s.slug} data-reveal style={{'--d': `${(i % 4) * 80}ms`} as React.CSSProperties}>
          <Link
            href={`/what-we-remove#${s.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-forest shadow-card sm:rounded-3xl"
          >
            <Image
              src={s.image}
              alt={`${s.title} removal by Medfield Junk`}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              placeholder="blur"
              className="object-cover opacity-90 transition-transform duration-700 ease-out-expo group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <h3 className="text-lg font-bold text-white sm:text-2xl">{s.title}</h3>
              <p className="mt-1 hidden text-sm text-white/75 sm:block">{s.blurb}</p>
            </div>
            <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 text-forest opacity-0 transition-all duration-500 ease-smooth group-hover:rotate-0 group-hover:opacity-100 sm:top-4 sm:right-4 -rotate-45">
              <ArrowUpRightIcon className="size-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
