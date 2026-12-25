import React from 'react'

import Cta from '@/app/components/Cta'
import Info from '@/app/components/InfoSection'
import {PageBuilderSection} from '@/sanity/lib/types'
import {dataAttr} from '@/sanity/lib/utils'

type BlockProps = {
  index: number
  block: PageBuilderSection
  pageId: string
  pageType: string
}

const Blocks = {
  callToAction: Cta,
  infoSection: Info,
} as Record<string, React.FC<BlockProps>>

export default function BlockRenderer({block, index, pageId, pageType}: BlockProps) {
  const Component = Blocks[block._type]
  if (!Component) return null

  return (
    <div
      data-sanity={dataAttr({
        id: pageId,
        type: pageType,
        path: `pageBuilder[_key=="${block._key}"]`,
      }).toString()}
    >
      <Component block={block} index={index} pageId={pageId} pageType={pageType} />
    </div>
  )
}
