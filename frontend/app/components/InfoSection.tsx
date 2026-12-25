import {type PortableTextBlock} from 'next-sanity'

import PortableText from '@/app/components/PortableText'
import {InfoSection as InfoSectionType} from '@/sanity.types'

type InfoProps = {block: InfoSectionType; index: number; pageId: string; pageType: string}

export default function InfoSection({block}: InfoProps) {
  return (
    <div>
      {block?.heading && (
        <h2 className="text-3xl font-bold text-forest sm:text-4xl">{block.heading}</h2>
      )}
      {block?.subheading && (
        <p className="mt-3 text-sm font-semibold tracking-[0.15em] text-brand-dark uppercase">
          {block.subheading}
        </p>
      )}
      {block?.content?.length ? (
        <PortableText className="mt-6 prose-lg" value={block.content as PortableTextBlock[]} />
      ) : null}
    </div>
  )
}
