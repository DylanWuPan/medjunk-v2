# medjunk.com

Website for **Medfield Junk**, a local junk removal company in Medfield, MA.

- `frontend/`: Next.js 16 (App Router) + Tailwind CSS v4 site
- `studio/`: Sanity Studio (homepage blurb, town/service-area pages, blog posts)

## Develop

```sh
npm install
npm run dev          # Next.js on :3000 and Sanity Studio on :3333
```

`frontend/.env.local` needs the Sanity project/dataset/token, `RESEND_API_KEY` (quote emails),
and `RECAPTCHA_SECRET_KEY`.

## Where things live

| What                                    | Where                                                                 |
| --------------------------------------- | --------------------------------------------------------------------- |
| Phone, email, nav, services list        | `frontend/app/lib/site.ts`                                            |
| SEO metadata + structured data          | `frontend/app/lib/seo.ts`                                             |
| Reviews / FAQs content                  | `frontend/app/lib/reviews.ts`, `frontend/app/lib/faqs.ts`             |
| Page sections (hero CTA, reviews, etc.) | `frontend/app/components/sections/`                                   |
| Town pages (`/{town}-junk-removal`)     | Sanity `page` docs, rendered by `frontend/app/[slug]/page.tsx`        |
| Images                                  | `frontend/public/images/` (keep originals ≤ ~2000px; Next.js resizes) |

New town pages: create a `page` in Sanity with slug `{town}-junk-removal` (or adapt
`scripts/create-town-pages.js`). They're picked up automatically by the homepage, footer,
sitemap and "nearby towns" links.
