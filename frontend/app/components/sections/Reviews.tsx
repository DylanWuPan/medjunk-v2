import {ArrowUpRightIcon, Stars} from '@/app/components/ui/Icons'
import {reviews} from '@/app/lib/reviews'
import {business, leaveReviewUrl} from '@/app/lib/site'

type Review = (typeof reviews)[number]

function ReviewCard({review}: {review: Review}) {
  const initials = review.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <figure className="mx-2.5 flex w-[19rem] shrink-0 flex-col rounded-3xl bg-white p-6 shadow-card sm:w-[23rem]">
      <Stars />
      <blockquote className="mt-3 line-clamp-6 flex-1 leading-relaxed text-forest/80">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-brand-light font-display text-sm font-bold text-brand-dark">
          {initials}
        </span>
        <span>
          <span className="block font-semibold text-forest">{review.name}</span>
          <span className="block text-xs text-forest/50">Google review</span>
        </span>
      </figcaption>
    </figure>
  )
}

function Row({items, reverse = false}: {items: readonly Review[]; reverse?: boolean}) {
  return (
    <div className="marquee overflow-hidden py-2">
      <div
        className="marquee-track"
        style={
          {
            '--duration': `${items.length * 7}s`,
            '--direction': reverse ? 'reverse' : 'normal',
          } as React.CSSProperties
        }
      >
        {items.map((r) => (
          <ReviewCard key={r.name} review={r} />
        ))}
        {/* Duplicate for a seamless loop; hidden from assistive tech. */}
        <div aria-hidden="true" className="flex">
          {items.map((r) => (
            <ReviewCard key={`dup-${r.name}`} review={r} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Reviews() {
  const half = Math.ceil(reviews.length / 2)
  return (
    <section className="overflow-hidden py-14 sm:py-20 md:py-28" aria-labelledby="reviews-heading">
      <div className="container">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Reviews from your neighbors</p>
          <h2
            id="reviews-heading"
            className="mt-3 text-3xl font-bold text-forest sm:text-4xl lg:text-5xl"
          >
            Every review is five stars
          </h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-card">
              <Stars />
              <span className="font-semibold text-forest">{business.googleRating}</span>
              <span className="text-sm text-forest/60">
                from {business.reviewCount}+ Google reviews
              </span>
            </span>
            <a
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline"
            >
              Read them all <ArrowUpRightIcon className="size-4" />
            </a>
            <a
              href={leaveReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest/60 hover:text-forest"
            >
              Leave a review <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-12 space-y-3">
        <Row items={reviews.slice(0, half)} />
        <Row items={reviews.slice(half)} reverse />
      </div>
    </section>
  )
}
