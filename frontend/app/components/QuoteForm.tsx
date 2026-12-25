'use client'

import Script from 'next/script'
import {useState} from 'react'

import {CheckIcon, PhoneIcon} from '@/app/components/ui/Icons'
import {business, telHref} from '@/app/lib/site'

const RECAPTCHA_SITE_KEY = '6LcYCQAsAAAAACEg8IF8fvPQQhMqyixGelhCUzL1'

declare global {
  interface Window {
    fbq?: (event: string, action: string) => void
    grecaptcha?: {
      execute(siteKey: string, options: {action: string}): Promise<string>
      ready(cb: () => void): void
    }
  }
}

const empty = {name: '', phone: '', email: '', zip: '', details: '', website: ''}
type Status = 'idle' | 'sending' | 'success' | 'error'

async function getRecaptchaToken() {
  const g = window.grecaptcha
  if (!g) throw new Error('reCAPTCHA not loaded')
  await new Promise<void>((resolve) => g.ready(resolve))
  return g.execute(RECAPTCHA_SITE_KEY, {action: 'submit'})
}

export default function QuoteForm({heading = 'Get your free quote'}: {heading?: string}) {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<Status>('idle')

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({...f, [e.target.name]: e.target.value}))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const token = await getRecaptchaToken()
      const verify = await fetch('/api/verify-recaptcha', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({recaptchaToken: token}),
      }).then((r) => r.json())
      if (!verify.success) throw new Error('reCAPTCHA failed')

      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Quote request failed')

      window.fbq?.('track', 'Lead')
      setForm(empty)
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const input =
    'w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-ink placeholder:text-forest/40 transition-shadow focus:border-brand focus:ring-4 focus:ring-brand/15 focus:outline-none'
  const label = 'mb-1.5 block text-sm font-semibold text-forest'

  return (
    <div className="relative w-full rounded-[1.75rem] bg-white p-6 shadow-lift ring-1 ring-forest/5 sm:p-9">
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
        strategy="lazyOnload"
      />

      {status === 'success' ? (
        <div className="animate-rise py-10 text-center" role="status">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand text-white shadow-[0_10px_30px_-10px_rgb(3_169_106/0.8)]">
            <CheckIcon className="size-8" strokeWidth={3} />
          </span>
          <h2 className="mt-6 text-3xl font-bold text-forest">Got it, thanks!</h2>
          <p className="mx-auto mt-3 max-w-sm text-forest/70">
            Your request is in. We’ll reach out within 24 hours with your quote. Need us sooner?
            Call{' '}
            <a href={telHref} className="font-semibold text-brand-dark">
              {business.phoneDisplay}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="btn btn-light mt-8 cursor-pointer"
          >
            Send another request
          </button>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-forest sm:text-3xl">{heading}</h2>
          <p className="mt-2 text-forest/70">
            Tell us what needs to go. We reply within 24 hours with an upfront price.
          </p>

          <form onSubmit={onSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="qf-name" className={label}>
                Name
              </label>
              <input
                id="qf-name"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={onChange}
                className={input}
                placeholder="Jane Smith"
              />
            </div>
            <div>
              <label htmlFor="qf-phone" className={label}>
                Phone
              </label>
              <input
                id="qf-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={onChange}
                className={input}
                placeholder="(508) 555-0123"
              />
            </div>
            <div>
              <label htmlFor="qf-email" className={label}>
                Email
              </label>
              <input
                id="qf-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={onChange}
                className={input}
                placeholder="you@example.com"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="qf-zip" className={label}>
                ZIP code
              </label>
              <input
                id="qf-zip"
                name="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                pattern="[0-9]{5}"
                maxLength={5}
                required
                value={form.zip}
                onChange={onChange}
                className={input}
                placeholder="02052"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="qf-details" className={label}>
                What do you need removed?
              </label>
              <textarea
                id="qf-details"
                name="details"
                rows={4}
                required
                value={form.details}
                onChange={onChange}
                className={input}
                placeholder="e.g. old sectional couch, a mattress, and about 10 boxes from the basement"
              />
            </div>

            {/* Honeypot for bots */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={onChange}
              className="hidden"
              autoComplete="off"
              tabIndex={-1}
              aria-hidden="true"
            />

            {status === 'error' && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2"
              >
                Something went wrong sending your request. Please try again or call us at{' '}
                <a href={telHref} className="font-semibold underline">
                  {business.phoneDisplay}
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn btn-primary mt-1 cursor-pointer py-4 text-lg disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
            >
              {status === 'sending' ? (
                <>
                  <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Sending…
                </>
              ) : (
                'Get My Free Quote'
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-forest/10 pt-5 text-sm text-forest/60">
            <PhoneIcon className="size-4 text-brand" />
            Prefer to talk?
            <a href={telHref} className="font-semibold text-forest hover:text-brand-dark">
              {business.phoneDisplay}
            </a>
          </div>
          <p className="mt-3 text-center text-[11px] text-forest/40">
            Protected by reCAPTCHA. Google{' '}
            <a href="https://policies.google.com/privacy" className="underline">
              Privacy
            </a>{' '}
            &amp;{' '}
            <a href="https://policies.google.com/terms" className="underline">
              Terms
            </a>{' '}
            apply.
          </p>
        </>
      )}
    </div>
  )
}
