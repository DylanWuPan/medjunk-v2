import Link from 'next/link'

import {PhoneIcon} from '@/app/components/ui/Icons'
import {telHref} from '@/app/lib/site'

/** Always-reachable call/quote actions on phones. */
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-forest/10 bg-cream/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden">
      <a href={telHref} className="btn btn-light py-3">
        <PhoneIcon className="size-4" /> Call Now
      </a>
      <Link href="/free-quote" className="btn btn-primary py-3">
        Free Quote
      </Link>
    </div>
  )
}
