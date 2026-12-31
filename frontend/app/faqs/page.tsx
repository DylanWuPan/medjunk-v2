import CtaBand from '@/app/components/sections/CtaBand'
import FaqList from '@/app/components/sections/FaqList'
import PageHeader from '@/app/components/sections/PageHeader'
import JsonLd from '@/app/components/ui/JsonLd'
import {faqs} from '@/app/lib/faqs'
import {absoluteUrl, pageMetadata} from '@/app/lib/seo'

export const metadata = pageMetadata({
  title: 'Junk Removal FAQs',
  description:
    'Answers to common junk removal questions: pricing, scheduling, service areas, accepted items, insurance, donations, recycling, and how to prepare.',
  path: '/faqs',
})

export default function FAQsPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': absoluteUrl('/faqs#faq'),
    'mainEntity': faqs.map((item) => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {'@type': 'Answer', 'text': item.a},
    })),
  }

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHeader
        eyebrow="FAQs"
        title="Frequently asked questions"
        lead="Everything our customers usually ask before booking. Still curious? Just give us a call."
        crumbs={[{name: 'FAQs', path: '/faqs'}]}
      />
      <section className="container max-w-3xl py-12 sm:py-16 md:py-24">
        <div data-reveal>
          <FaqList faqs={faqs} />
        </div>
      </section>
      <CtaBand
        title="Still have questions?"
        lead="We’re happy to help. Call, text, or send a quote request and we’ll get right back to you."
      />
    </>
  )
}
