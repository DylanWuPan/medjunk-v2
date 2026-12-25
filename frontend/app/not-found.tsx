import Link from 'next/link'

import {PhoneIcon} from '@/app/components/ui/Icons'
import {business, telHref} from '@/app/lib/site'

export default function NotFound() {
  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="animate-rise font-display text-8xl font-extrabold text-brand sm:text-9xl">
        404
      </p>
      <h1
        className="animate-rise mt-4 text-3xl font-bold text-forest sm:text-4xl"
        style={{'--d': '80ms'} as React.CSSProperties}
      >
        Looks like this page got hauled away
      </h1>
      <p
        className="animate-rise mt-4 max-w-md text-lg text-forest/70"
        style={{'--d': '160ms'} as React.CSSProperties}
      >
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <div
        className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row"
        style={{'--d': '240ms'} as React.CSSProperties}
      >
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <a href={telHref} className="btn btn-light">
          <PhoneIcon className="size-4" /> {business.phoneDisplay}
        </a>
      </div>
    </section>
  )
}
