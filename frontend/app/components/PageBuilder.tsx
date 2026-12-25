'use client'

import {SanityDocument} from 'next-sanity'
import {useOptimistic} from 'next-sanity/hooks'

import BlockRenderer from '@/app/components/BlockRenderer'
import {GetPageQueryResult} from '@/sanity.types'
import {PageBuilderSection} from '@/sanity/lib/types'
import {dataAttr} from '@/sanity/lib/utils'

type PageData = {_id: string; _type: string; pageBuilder?: PageBuilderSection[]}

/** Renders the blocks from a Sanity page's `pageBuilder` field (with live/optimistic updates). */
export default function PageBuilder({page}: {page: GetPageQueryResult}) {
  const sections = useOptimistic<PageBuilderSection[] | undefined, SanityDocument<PageData>>(
    page?.pageBuilder || [],
    (current, action) => {
      if (action.id !== page?._id) return current
      if (action.document.pageBuilder) {
        // Reconcile references: https://www.sanity.io/docs/enabling-drag-and-drop#ffe728eea8c1
        return action.document.pageBuilder.map(
          (section) => current?.find((s) => s._key === section?._key) || section,
        )
      }
      return current
    },
  )

  if (!page || !sections?.length) return null

  return (
    <div
      className="space-y-10"
      data-sanity={dataAttr({id: page._id, type: page._type, path: 'pageBuilder'}).toString()}
    >
      {sections.map((block, index) => (
        <BlockRenderer
          key={block._key}
          index={index}
          block={block}
          pageId={page._id}
          pageType={page._type}
        />
      ))}
    </div>
  )
}
