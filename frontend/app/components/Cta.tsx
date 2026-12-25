import {stegaClean} from '@sanity/client/stega'
import {PortableTextBlock} from 'next-sanity'

import PortableText from '@/app/components/PortableText'
import ResolvedLink from '@/app/components/ResolvedLink'
import Image from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type CtaProps = {
  block: ExtractPageBuilderType<'callToAction'>
  index: number
  pageType: string
  pageId: string
}

export default function CTA({block}: CtaProps) {
  const {heading, eyebrow, body = [], button, image, theme, contentAlignment} = block
  const isDark = theme === 'dark'
  const isImageFirst = stegaClean(contentAlignment) === 'imageFirst'

  return (
    <section
      className={`grid gap-8 rounded-[2rem] p-8 sm:p-10 lg:grid-cols-2 ${
        isDark ? 'dark bg-forest text-white' : 'bg-white shadow-card'
      }`}
    >
      <div className={`flex flex-col gap-3 ${isImageFirst && image ? 'lg:order-2' : ''}`}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {heading && <h2 className="text-3xl font-bold sm:text-4xl">{heading}</h2>}
        {body && <PortableText value={body as PortableTextBlock[]} className="dark:prose-invert" />}
        {button?.buttonText && button?.link && (
          <div className="mt-3">
            <ResolvedLink link={button.link} className="btn btn-primary">
              {button.buttonText}
            </ResolvedLink>
          </div>
        )}
      </div>
      {image?.asset?._ref && (
        <Image
          id={image.asset._ref}
          alt={heading || ''}
          width={704}
          crop={image.crop}
          mode="cover"
          className="rounded-2xl"
        />
      )}
    </section>
  )
}
