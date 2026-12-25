import Link from 'next/link'

import {PinIcon} from '@/app/components/ui/Icons'
import {townFromPageName} from '@/app/lib/site'

export default function TownGrid({
  towns,
  currentSlug,
}: {
  towns: {name: string | null; slug: string | null}[]
  currentSlug?: string
}) {
  return (
    <ul className="flex flex-wrap justify-center gap-2.5">
      {towns
        .filter((t) => t.slug && t.slug !== currentSlug)
        .map((town, i) => (
          <li
            key={town.slug}
            data-reveal="scale"
            style={{'--d': `${Math.min(i * 25, 500)}ms`} as React.CSSProperties}
          >
            <Link
              href={`/${town.slug}`}
              className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 font-medium text-forest shadow-card ring-1 ring-forest/5 transition-all duration-500 ease-smooth hover:-translate-y-0.5 hover:bg-forest hover:text-white"
            >
              <PinIcon className="size-4 text-brand transition-colors group-hover:text-brand-light" />
              {townFromPageName(town.name)}
            </Link>
          </li>
        ))}
    </ul>
  )
}
