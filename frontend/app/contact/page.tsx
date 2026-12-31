import QuoteForm from '@/app/components/QuoteForm'
import PageHeader from '@/app/components/sections/PageHeader'
import {MailIcon, PhoneIcon, PinIcon, socialIcons} from '@/app/components/ui/Icons'
import {pageMetadata} from '@/app/lib/seo'
import {business, mailHref, socials, telHref} from '@/app/lib/site'

export const metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Contact Medfield Junk for fast junk removal in Medfield and Eastern Massachusetts. Call or text (617) 922-9752, email us, or request a free quote online.',
  path: '/contact',
})

export default function ContactPage() {
  const methods = [
    {
      icon: PhoneIcon,
      title: 'Call or text',
      value: business.phoneDisplay,
      href: telHref,
      note: 'Fastest way to reach us',
    },
    {
      icon: MailIcon,
      title: 'Email',
      value: business.email,
      href: mailHref,
      note: 'Send photos anytime',
    },
    {
      icon: PinIcon,
      title: 'Based in',
      value: 'Medfield, MA',
      note: 'Serving Eastern Massachusetts',
    },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We’re fast, friendly, and local"
        lead="Reach out however you like. We usually reply within 24 hours."
        crumbs={[{name: 'Contact', path: '/contact'}]}
      />
      <section className="container grid gap-10 py-12 sm:py-16 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="space-y-4">
          {methods.map((m, i) => {
            const Inner = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white">
                  <m.icon className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-forest/60">{m.title}</span>
                  <span className="block font-display text-xl font-bold break-all text-forest">
                    {m.value}
                  </span>
                  <span className="block text-sm text-forest/50">{m.note}</span>
                </span>
              </>
            )
            const cls =
              'group flex items-center gap-4 rounded-3xl bg-white p-5 shadow-card transition-all duration-500 ease-smooth'
            return (
              <div key={m.title} data-reveal style={{'--d': `${i * 80}ms`} as React.CSSProperties}>
                {m.href ? (
                  <a href={m.href} className={`${cls} hover:-translate-y-0.5 hover:shadow-lift`}>
                    {Inner}
                  </a>
                ) : (
                  <div className={cls}>{Inner}</div>
                )}
              </div>
            )
          })}
          <div data-reveal className="rounded-3xl bg-forest p-6 text-white">
            <p className="font-display text-lg font-semibold">Follow along</p>
            <p className="mt-1 text-sm text-white/65">
              Behind-the-scenes hauls, before &amp; afters, and the occasional trailer build.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.name]
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-brand"
                  >
                    <Icon className="size-4" /> {s.name}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        <div data-reveal="right">
          <QuoteForm heading="Send us a message" />
        </div>
      </section>
    </>
  )
}
