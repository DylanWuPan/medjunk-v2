import type {Metadata, ResolvingMetadata} from 'next'
import {notFound} from 'next/navigation'
import {type PortableTextBlock} from 'next-sanity'
import {Suspense} from 'react'
import Link from 'next/link'

import Avatar from '@/app/components/Avatar'
import DateComponent from '@/app/components/Date'
import CtaBand from '@/app/components/sections/CtaBand'
import JsonLd from '@/app/components/ui/JsonLd'
import {MorePosts} from '@/app/components/Posts'
import PortableText from '@/app/components/PortableText'
import Image from '@/app/components/SanityImage'
import {absoluteUrl, breadcrumbJsonLd, defaultDescription, siteName} from '@/app/lib/seo'
import {sanityFetch} from '@/sanity/lib/live'
import {postPagesSlugs, postQuery} from '@/sanity/lib/queries'
import {resolveOpenGraphImage} from '@/sanity/lib/utils'

type Props = {
  params: Promise<{slug: string}>
}

/**
 * Generate the static params for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 */
export async function generateStaticParams() {
  const {data} = await sanityFetch({
    query: postPagesSlugs,
    // Use the published perspective in generateStaticParams
    perspective: 'published',
    stega: false,
  })
  return data
}

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const params = await props.params
  const {data: post} = await sanityFetch({
    query: postQuery,
    params,
    // Metadata should never contain stega
    stega: false,
  })
  const previousImages = (await parent).openGraph?.images || []
  const ogImage = resolveOpenGraphImage(post?.coverImage)

  return {
    authors:
      post?.author?.firstName && post?.author?.lastName
        ? [{name: `${post.author.firstName} ${post.author.lastName}`}]
        : [],
    title: post?.title,
    description: post?.excerpt || defaultDescription,
    alternates: {
      canonical: absoluteUrl(`/blog/${params.slug}`),
    },
    openGraph: {
      title: post?.title || siteName,
      description: post?.excerpt || defaultDescription,
      url: absoluteUrl(`/blog/${params.slug}`),
      siteName,
      type: 'article',
      publishedTime: post?.date,
      modifiedTime: post?.date,
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: post?.title || siteName,
      description: post?.excerpt || defaultDescription,
      images: ogImage ? [ogImage.url] : [absoluteUrl('/images/og.jpg')],
    },
  } satisfies Metadata
}

export default async function PostPage(props: Props) {
  const params = await props.params
  const [{data: post}] = await Promise.all([sanityFetch({query: postQuery, params})])

  if (!post?._id) {
    return notFound()
  }

  const authorName =
    post.author?.firstName && post.author?.lastName
      ? `${post.author.firstName} ${post.author.lastName}`
      : siteName
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt || defaultDescription,
    'url': absoluteUrl(`/blog/${params.slug}`),
    'datePublished': post.date,
    'dateModified': post.date,
    'author': {
      '@type': 'Person',
      'name': authorName,
    },
    'publisher': {
      '@id': absoluteUrl('/#business'),
    },
  }

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd,
          breadcrumbJsonLd([
            {name: 'Blog', path: '/blog'},
            {name: post.title, path: `/blog/${params.slug}`},
          ]),
        ]}
      />
      <article>
        <header className="-mt-16 border-b border-forest/10 bg-sand/60 pt-16 md:-mt-20 md:pt-20">
          <div className="container max-w-3xl py-14 md:py-20">
            <Link
              href="/blog"
              className="animate-rise inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline"
            >
              ← All articles
            </Link>
            <h1
              className="animate-rise mt-5 text-4xl font-bold text-forest sm:text-5xl"
              style={{'--d': '80ms'} as React.CSSProperties}
            >
              {post.title}
            </h1>
            <div
              className="animate-rise mt-6 text-forest/70"
              style={{'--d': '160ms'} as React.CSSProperties}
            >
              {post.author?.firstName && post.author?.lastName ? (
                <Avatar person={post.author} date={post.date} />
              ) : (
                <DateComponent dateString={post.date} />
              )}
            </div>
          </div>
        </header>
        <div className="container max-w-3xl py-12 md:py-16">
          {post.coverImage?.asset?._ref && (
            <Image
              id={post.coverImage.asset._ref}
              alt={post.coverImage.alt || ''}
              className="mb-10 w-full rounded-3xl shadow-card"
              width={1024}
              height={538}
              mode="cover"
              hotspot={post.coverImage.hotspot}
              crop={post.coverImage.crop}
            />
          )}
          {post.content?.length ? (
            <PortableText className="prose-lg" value={post.content as PortableTextBlock[]} />
          ) : null}
        </div>
      </article>
      <section className="border-t border-forest/10 bg-sand/60">
        <div className="container py-12 sm:py-16 md:py-24">
          <Suspense>
            <MorePosts skip={post._id} limit={3} />
          </Suspense>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
