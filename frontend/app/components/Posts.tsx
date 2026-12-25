import Link from 'next/link'

import DateComponent from '@/app/components/Date'
import {ArrowRightIcon} from '@/app/components/ui/Icons'
import {AllPostsQueryResult} from '@/sanity.types'
import {sanityFetch} from '@/sanity/lib/live'
import {allPostsQuery, morePostsQuery} from '@/sanity/lib/queries'
import {dataAttr} from '@/sanity/lib/utils'

type Post = AllPostsQueryResult[number]

function PostCard({post, index}: {post: Post; index: number}) {
  const {_id, title, slug, excerpt, date} = post
  return (
    <article
      data-reveal
      style={{'--d': `${(index % 3) * 90}ms`} as React.CSSProperties}
      data-sanity={dataAttr({id: _id, type: 'post', path: 'title'}).toString()}
      className="group relative flex flex-col rounded-3xl bg-white p-7 shadow-card lift"
    >
      <p className="text-sm text-forest/50">
        <DateComponent dateString={date} />
      </p>
      <h3 className="mt-3 text-2xl font-bold text-forest">
        <Link href={`/blog/${slug}`} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      {excerpt && (
        <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-forest/70">{excerpt}</p>
      )}
      <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-dark">
        Read article
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  )
}

function PostGrid({posts}: {posts: Post[]}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => (
        <PostCard key={post._id} post={post} index={i} />
      ))}
    </div>
  )
}

export async function MorePosts({skip, limit}: {skip: string; limit: number}) {
  const {data} = await sanityFetch({query: morePostsQuery, params: {skip, limit}})
  if (!data?.length) return null
  return (
    <>
      <h2 className="mb-8 text-3xl font-bold text-forest">More from the blog</h2>
      <PostGrid posts={data} />
    </>
  )
}

export async function AllPosts() {
  const {data} = await sanityFetch({query: allPostsQuery})
  if (!data?.length) {
    return (
      <p className="rounded-3xl bg-white p-10 text-center text-forest/60 shadow-card">
        New articles are on the way. Check back soon!
      </p>
    )
  }
  return <PostGrid posts={data} />
}
