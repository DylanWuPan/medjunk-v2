import type {StaticImageData} from 'next/image'

import appliancesImg from '@/public/images/appliances.jpg'
import cleanoutImg from '@/public/images/cleanout.jpg'
import furnitureImg from '@/public/images/furniture.jpg'
import householdImg from '@/public/images/household.jpg'
import mattressImg from '@/public/images/mattress.jpg'
import trailerBuildImg from '@/public/images/trailer-build.jpg'
import trailerLoadImg from '@/public/images/trailer-load.jpg'
import yardImg from '@/public/images/yard.jpg'

/** Single source of truth for business details used across the site. */
export const business = {
  name: 'Medfield Junk',
  phone: '+16179229752',
  phoneDisplay: '(617) 922-9752',
  email: 'medfieldjunk@gmail.com',
  town: 'Medfield',
  region: 'MA',
  /** Shown across the site. Update when the Google review count grows. */
  googleRating: '5.0',
  reviewCount: 85,
  googleReviewsUrl:
    'https://www.google.com/search?q=Medfield+Junk+Reviews&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOZ7rfXm343NJgN88tNJZOg67IoTgEb6ATeeUcLB8N8OV0YbrEaGjINZiwU9piQvOwKn-2DH1BIbtlMj45sdl2ItECWqR',
} as const

export const telHref = `tel:${business.phone}`
export const mailHref = `mailto:${business.email}`
export const leaveReviewUrl = `${business.googleReviewsUrl}#lrd=0x6cf165bb75082545:0x10449d63e2f1c953,3,,,,`

export const socials = [
  {name: 'Instagram', href: 'https://www.instagram.com/medfieldjunk/', handle: '@medfieldjunk'},
  {name: 'TikTok', href: 'https://www.tiktok.com/@medfieldjunk', handle: '@medfieldjunk'},
  {name: 'YouTube', href: 'https://www.youtube.com/@medfieldjunk', handle: '@MedfieldJunk'},
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/groups/1600551710187257/posts/3987795331462871/',
    handle: 'Medfield Junk',
  },
] as const

export const navLinks = [
  {href: '/what-we-remove', label: 'What We Remove'},
  {href: '/pricing', label: 'Pricing'},
  {href: '/about', label: 'About'},
  {href: '/faqs', label: 'FAQs'},
  {href: '/contact', label: 'Contact'},
] as const

export type Service = {
  slug: string
  title: string
  blurb: string
  items: string
  note: string
  image: StaticImageData
}

export const services: Service[] = [
  {
    slug: 'furniture',
    title: 'Furniture',
    blurb: 'Couches, dressers, tables, beds and more.',
    items:
      'Sofas, sectionals, armchairs, recliners, dining tables, chairs, bed frames, dressers, desks, bookshelves, entertainment centers, and outdoor furniture.',
    note: 'We happily disassemble as needed.',
    image: furnitureImg,
  },
  {
    slug: 'mattresses',
    title: 'Mattresses',
    blurb: 'Mattresses and box springs, any size.',
    items: 'All sizes and conditions of mattresses and box springs.',
    note: 'Responsibly recycled through specialized facilities.',
    image: mattressImg,
  },
  {
    slug: 'appliances',
    title: 'Appliances',
    blurb: 'Fridges, washers, dryers, ovens and AC units.',
    items: 'Refrigerators, washers, dryers, ovens, dishwashers, microwaves, AC units, and more.',
    note: 'Handled safely, including refrigerants.',
    image: appliancesImg,
  },
  {
    slug: 'cleanouts',
    title: 'Full Cleanouts',
    blurb: 'Basements, attics, garages and whole homes.',
    items: 'Bedrooms, basements, attics, garages, or entire homes and estates.',
    note: 'Handled with care and sensitivity.',
    image: cleanoutImg,
  },
  {
    slug: 'yard-waste',
    title: 'Yard & Outdoor',
    blurb: 'Brush, grills, trampolines, sheds and fencing.',
    items: 'Lawn equipment, grills, trampolines, sheds, fencing, and yard debris.',
    note: 'Seasonal cleanups available.',
    image: yardImg,
  },
  {
    slug: 'construction-debris',
    title: 'Construction Debris',
    blurb: 'Drywall, lumber, flooring and reno waste.',
    items: 'Drywall, lumber, flooring, tile, insulation, fixtures, and renovation waste.',
    note: 'Great for contractors and DIY projects.',
    image: trailerBuildImg,
  },
  {
    slug: 'electronics',
    title: 'Electronics & TVs',
    blurb: 'TVs, computers, printers and e-waste.',
    items: 'TVs, computers, printers, speakers, gaming systems, and e-waste.',
    note: 'Disposed of responsibly through proper facilities.',
    image: trailerLoadImg,
  },
  {
    slug: 'everything-else',
    title: 'Everything Else',
    blurb: 'Boxes, clothes, toys, décor and clutter.',
    items:
      'Boxes, clothing, books, décor, toys, exercise equipment, hot tubs, and general clutter.',
    note: 'We donate usable items whenever possible.',
    image: householdImg,
  },
]

/** Fallback list used for structured data when Sanity town pages aren't available. */
export const coreServiceAreas = [
  'Medfield',
  'Westwood',
  'Norwood',
  'Dover',
  'Sherborn',
  'Needham',
  'Dedham',
  'Millis',
  'Medway',
  'Walpole',
  'Franklin',
  'Wrentham',
  'Wellesley',
  'Natick',
  'Newton',
  'Framingham',
]

export function townFromPageName(name?: string | null) {
  return (name || '').replace(/\s*Junk Removal\s*$/i, '').trim()
}
