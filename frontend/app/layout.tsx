import './globals.css'

import {Analytics} from '@vercel/analytics/next'
import {SpeedInsights} from '@vercel/speed-insights/next'
import type {Metadata, Viewport} from 'next'
import {Bricolage_Grotesque, Inter} from 'next/font/google'
import {draftMode} from 'next/headers'
import Script from 'next/script'
import {toPlainText} from 'next-sanity'
import {VisualEditing} from 'next-sanity/visual-editing'
import {Toaster} from 'sonner'

import {handleError} from '@/app/client-utils'
import DraftModeToast from '@/app/components/DraftModeToast'
import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import MobileCallBar from '@/app/components/sections/MobileCallBar'
import JsonLd from '@/app/components/ui/JsonLd'
import Loader, {loaderSkipScript} from '@/app/components/ui/Loader'
import RevealObserver from '@/app/components/ui/RevealObserver'
import {
  absoluteUrl,
  defaultDescription,
  defaultOgImage,
  localBusinessJsonLd,
  siteName,
  siteUrl,
  websiteJsonLd,
} from '@/app/lib/seo'
import {sanityFetch, SanityLive} from '@/sanity/lib/live'
import {settingsQuery} from '@/sanity/lib/queries'

const GA_ID = 'G-WFX7DTQY0Q'
const META_PIXEL_ID = '2246116826221964'

export async function generateMetadata(): Promise<Metadata> {
  const {data: settings} = await sanityFetch({query: settingsQuery, stega: false})
  const description = settings?.description ? toPlainText(settings.description) : defaultDescription

  return {
    metadataBase: new URL(siteUrl),
    applicationName: siteName,
    title: {template: `%s | ${siteName}`, default: `${siteName} | Junk Removal in Medfield, MA`},
    description,
    category: 'Junk removal',
    formatDetection: {telephone: true},
    robots: {
      index: true,
      follow: true,
      googleBot: {'index': true, 'follow': true, 'max-image-preview': 'large', 'max-snippet': -1},
    },
    openGraph: {
      siteName,
      type: 'website',
      locale: 'en_US',
      images: [{url: absoluteUrl(defaultOgImage), width: 1200, height: 630}],
    },
    twitter: {card: 'summary_large_image'},
    other: {'geo.region': 'US-MA', 'geo.placename': 'Medfield'},
  }
}

export const viewport: Viewport = {
  themeColor: '#0f2e22',
}

const inter = Inter({variable: '--font-inter', subsets: ['latin'], display: 'swap'})
const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  display: 'swap',
})

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {isEnabled: isDraftMode} = await draftMode()

  return (
    <html
      lang="en"
      className={`overflow-x-clip ${inter.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" href="/images/logo.jpg" as="image" />
        <script dangerouslySetInnerHTML={{__html: loaderSkipScript}} />
      </head>
      {/* overflow-x-clip stops sideways scroll on phones (e.g. slide-in reveals); `clip`, not
          `hidden`, so the sticky header still sticks. */}
      <body className="overflow-x-clip font-sans">
        <Loader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
        >
          Skip to main content
        </a>
        <JsonLd data={[localBusinessJsonLd(), websiteJsonLd()]} />

        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <MobileCallBar />
        <RevealObserver />

        {isDraftMode && (
          <>
            <Toaster />
            <DraftModeToast />
            <VisualEditing />
          </>
        )}
        <SanityLive onError={handleError} />

        {/* Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{display: 'none'}}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
