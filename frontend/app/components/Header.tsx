'use client'

import Image from 'next/image'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'

import {ArrowRightIcon, PhoneIcon} from '@/app/components/ui/Icons'
import {business, navLinks, telHref} from '@/app/lib/site'
import logo from '@/public/images/logo.jpg'

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation.
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
  }

  // Lock page scroll while the menu is open. Lock <html>, not <body>: <html> has
  // overflow-x: clip, so overflow on <body> would make it a scroll container and
  // the sticky header would scroll away with the page.
  useEffect(() => {
    const html = document.documentElement
    html.style.overflow = open ? 'hidden' : ''
    return () => {
      html.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  // Transparent at the top of every page; page intros sit behind it.

  // Close the menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-smooth ${
          !scrolled && !open
            ? 'bg-transparent'
            : 'bg-cream/90 shadow-[0_1px_0_rgb(15_46_34/0.08),0_8px_24px_-16px_rgb(15_46_34/0.3)] backdrop-blur-lg'
        }`}
      >
        <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" className="group flex items-center gap-3" aria-label="Medfield Junk home">
            <Image
              src={logo}
              alt=""
              width={48}
              height={48}
              priority
              className="size-10 rounded-xl shadow-card transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-105 md:size-12"
            />
            <span className="font-display text-lg leading-none font-bold tracking-tight text-forest transition-colors duration-500 md:text-xl">
              Medfield Junk
              <span className="mt-1 block text-[0.65rem] font-semibold tracking-[0.2em] text-brand-dark uppercase transition-colors duration-500">
                Junk Removal · MA
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className="group relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-forest/80 transition-colors duration-300 hover:text-forest aria-[current=page]:text-forest"
                  >
                    {link.label}
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 ease-out-expo group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 font-semibold text-forest transition-colors duration-500 hover:text-brand-dark md:flex"
            >
              <PhoneIcon className="size-4" />
              {business.phoneDisplay}
            </a>
            <Link href="/free-quote" className="btn btn-primary hidden px-5 py-2.5 sm:inline-flex">
              Free Quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative grid size-11 place-items-center rounded-full text-forest transition-colors duration-500 hover:bg-forest/5 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span
                className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-1.5'}`}
              />
              <span
                className={`absolute h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-1.5'}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/*
        Mobile menu. Rendered outside <header> on purpose: the header's backdrop-filter
        makes it the containing block for fixed children, which collapsed the menu.
      */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto overscroll-contain bg-cream transition-[opacity,visibility] duration-300 md:top-20 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile"
          className="container flex min-h-full flex-col pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <ul className="flex flex-col">
            {[{href: '/', label: 'Home'}, ...navLinks, {href: '/blog', label: 'Blog'}].map(
              (link, i) => (
                <li
                  key={link.href}
                  className={`border-b border-forest/10 transition-all duration-500 ease-out-expo ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                  style={{transitionDelay: open ? `${60 + i * 40}ms` : '0ms'}}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-forest"
                  >
                    {link.label}
                    <ArrowRightIcon className="size-5 text-brand" />
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href="/free-quote" className="btn btn-primary py-4 text-lg">
              Get a Free Quote
            </Link>
            <a href={telHref} className="btn btn-light py-4 text-lg">
              <PhoneIcon className="size-5" /> Call {business.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
