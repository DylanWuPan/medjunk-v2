import type {Metadata} from 'next'

import {business, coreServiceAreas, services, socials} from '@/app/lib/site'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://medjunk.com').replace(
  /\/+$/,
  '',
)
export const siteName = business.name
export const defaultOgImage = '/images/og.jpg'

export const defaultDescription =
  'Fast, friendly junk removal in Medfield and Eastern Massachusetts. Upfront per-item pricing, quotes within 24 hours, and we donate and recycle whatever we can.'

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  image?: string
  /** Skip the "| Medfield Junk" title template (used on the homepage). */
  absoluteTitle?: boolean
}): Metadata {
  const url = absoluteUrl(path)
  const images = [{url: absoluteUrl(image), alt: `${siteName}: local junk removal`}]

  return {
    title: absoluteTitle ? {absolute: title} : title,
    description,
    alternates: {canonical: url},
    openGraph: {title, description, url, siteName, type: 'website', locale: 'en_US', images},
    twitter: {card: 'summary_large_image', title, description, images: images.map((i) => i.url)},
  }
}

export function localBusinessJsonLd(areas: string[] = coreServiceAreas) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': absoluteUrl('/#business'),
    'name': siteName,
    'url': siteUrl,
    'logo': absoluteUrl('/images/logo.jpg'),
    'image': absoluteUrl(defaultOgImage),
    'email': business.email,
    'telephone': business.phone,
    'priceRange': '$$',
    'description': defaultDescription,
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': business.town,
      'addressRegion': business.region,
      'postalCode': '02052',
      'addressCountry': 'US',
    },
    'geo': {'@type': 'GeoCoordinates', 'latitude': 42.1876, 'longitude': -71.3067},
    'areaServed': areas.map((name) => ({'@type': 'City', 'name': `${name}, MA`})),
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Junk removal services',
      'itemListElement': services.map((s) => ({
        '@type': 'Offer',
        'itemOffered': {'@type': 'Service', 'name': `${s.title} removal`, 'description': s.items},
      })),
    },
    'sameAs': socials.map((s) => s.href),
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    'name': siteName,
    'url': siteUrl,
    'publisher': {'@id': absoluteUrl('/#business')},
  }
}

export function breadcrumbJsonLd(items: {name: string; path: string}[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [{name: 'Home', path: '/'}, ...items].map((item, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': item.name,
      'item': absoluteUrl(item.path),
    })),
  }
}

export function serviceJsonLd({town, path}: {town: string; path: string}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Junk removal',
    'name': `Junk Removal in ${town}, MA`,
    'url': absoluteUrl(path),
    'provider': {'@id': absoluteUrl('/#business')},
    'areaServed': {'@type': 'City', 'name': `${town}, MA`},
  }
}
