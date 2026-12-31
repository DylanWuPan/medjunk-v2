import PageHeader from '@/app/components/sections/PageHeader'
import CtaBand from '@/app/components/sections/CtaBand'
import {AllPosts} from '@/app/components/Posts'
import {pageMetadata} from '@/app/lib/seo'

export const metadata = pageMetadata({
  title: 'Junk Removal Tips & Guides',
  description:
    'Helpful junk removal tips from Medfield Junk: cleanout planning, furniture and appliance removal, recycling, and donation advice for Massachusetts homeowners.',
  path: '/blog',
})

export default async function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Tips, guides & stories"
        lead="Practical advice for decluttering, cleanouts, and getting rid of stuff responsibly in Massachusetts."
        crumbs={[{name: 'Blog', path: '/blog'}]}
      />
      <section className="container py-12 sm:py-16 md:py-24">
        <AllPosts />
      </section>
      <CtaBand />
    </>
  )
}
