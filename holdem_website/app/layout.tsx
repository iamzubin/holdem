import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
import { Footer } from './footer'
import { Analytics } from '@vercel/analytics/react'
import { GoogleAnalytics } from '@next/third-parties/google'
import { PillNav } from './components/pill-nav'
import {
  GITHUB_REPO,
  STORE_PRICE,
  STORE_PRODUCT_ID,
  STORE_TRIAL,
  STORE_VERSION,
  WEBSITE_URL,
} from '@/lib/constants'

const STORE_LISTING_URL = `https://apps.microsoft.com/detail/${STORE_PRODUCT_ID}`

// GA4 Measurement ID — override with NEXT_PUBLIC_GA_MEASUREMENT_ID env var.
const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-9T07RLQTXG'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ededef',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://holdem.iamzub.in'),
  title: {
    default: 'Holdem: Dropover for Windows, a drag and drop file shelf',
    template: '%s | Holdem',
  },
  description:
    'Holdem is a drag-and-drop file shelf for Windows 10 and 11. To move files between windows and apps, drop them on the shelf, switch, then drag them out.',
  // Google Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel
  // env vars to emit the google-site-verification meta tag.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  keywords: [
    'Holdem',
    'drag and drop shelf Windows',
    'Dropover alternative Windows',
    'Dropshelf alternative',
    'DropPoint alternative',
    'file shelf Windows',
    'drag drop utility',
    'move files between windows',
    'app for moving files Windows',
  ],
  alternates: {
    canonical: 'https://holdem.iamzub.in',
  },
  robots: {
    index: true,
    follow: true,
    // Lets Google show the full-size preview image with a result.
    'max-image-preview': 'large',
  },
  openGraph: {
    title: 'Holdem: Dropover for Windows, a drag and drop file shelf',
    description:
      'A drag-and-drop file shelf for Windows. Collect files from several places, then drag them all out at once. Get it from the Microsoft Store.',
    url: 'https://holdem.iamzub.in',
    siteName: 'Holdem',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem, a drag-and-drop file shelf for Windows, showing the floating shelf holding 6 files',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@iamzub_in',
    creator: '@iamzub_in',
    title: 'Holdem: Dropover for Windows, a drag and drop file shelf',
    description:
      'A drag-and-drop file shelf for Windows. Get it from the Microsoft Store.',
    images: ['/og.png'],
  },
}

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Structured data for search and AI answer engines. Every feature listed
  // here comes from holdem-store-launch/content/facts.md.
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${WEBSITE_URL}/#app`,
        name: 'Holdem',
        alternateName: 'Holdem - Drag & Drop Shelf',
        description: `Holdem is a floating drag-and-drop shelf for Windows. Drop files, images, links and text on it, go to another folder, email or chat, then drag them out. A one-time purchase on the Microsoft Store, with a ${STORE_TRIAL}. A free, open-source version with fewer features is also available.`,
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'File management',
        operatingSystem: 'Windows 10 version 1809 or later, Windows 11 (x64)',
        softwareVersion: STORE_VERSION,
        url: WEBSITE_URL,
        image: `${WEBSITE_URL}/holdem-icon.svg`,
        screenshot: `${WEBSITE_URL}/og.png`,
        downloadUrl: STORE_LISTING_URL,
        installUrl: STORE_LISTING_URL,
        featureList: [
          'Edge peek: the shelf leans in from the screen edge when a file drag starts',
          'Shake the mouse while dragging, or press Win+Shift+H, to open the shelf at the pointer',
          'Takes files, folders, web images, links, text snippets, email attachments, classic Outlook emails, chat images, and files from ZIP, 7-Zip and WinRAR',
          'Several shelves as tabs; reopen a closed shelf with Ctrl+Shift+T for 7 days',
          'Space to preview, copy as files, copy paths, copy to a folder, compress to ZIP, pin, undo, F2 rename',
          'Resize images and convert them to PNG or JPEG without changing the original',
          'Says why a drop could not be added',
          'Light, dark or system theme, Mica on Windows 11, 25 languages',
          'No account; files never leave the computer',
        ],
        offers: {
          '@type': 'Offer',
          name: 'Microsoft Store',
          price: STORE_PRICE.replace('$', ''),
          priceCurrency: 'USD',
          url: STORE_LISTING_URL,
          availability: 'https://schema.org/InStock',
        },
        sameAs: [STORE_LISTING_URL],
        author: { '@id': `${WEBSITE_URL}/#author` },
        publisher: { '@id': `${WEBSITE_URL}/#author` },
        brand: { '@id': `${WEBSITE_URL}/#brand` },
      },
      {
        // The Holdem project as a named thing of its own, so search and
        // answer engines can tell it from the card game and tie the site,
        // the Store listing and the repo to one name.
        '@type': 'Organization',
        '@id': `${WEBSITE_URL}/#brand`,
        name: 'Holdem',
        url: WEBSITE_URL,
        logo: `${WEBSITE_URL}/holdem-icon.svg`,
        description:
          'Holdem makes a drag-and-drop file shelf for Windows 10 and 11.',
        founder: { '@id': `${WEBSITE_URL}/#author` },
        sameAs: [STORE_LISTING_URL, GITHUB_REPO],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${GITHUB_REPO}/issues/new`,
        },
      },
      {
        // The open-source build is a separate product with fewer features,
        // so its $0 offer must not sit on the Store app's entity.
        '@type': 'SoftwareApplication',
        '@id': `${WEBSITE_URL}/#open-source`,
        name: 'Holdem (open-source version)',
        description:
          'The free, open-source (MIT) version of Holdem on GitHub, with fewer features than the Microsoft Store version.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Windows 10 version 1809 or later, Windows 11 (x64)',
        url: GITHUB_REPO,
        license: `${GITHUB_REPO}/blob/master/LICENSE`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          url: `${GITHUB_REPO}/releases`,
        },
        author: { '@id': `${WEBSITE_URL}/#author` },
      },
      {
        '@type': 'Person',
        '@id': `${WEBSITE_URL}/#author`,
        name: 'Zubin Choudhary',
        url: 'https://iamzub.in',
      },
      {
        '@type': 'WebSite',
        '@id': `${WEBSITE_URL}/#website`,
        name: 'Holdem',
        url: WEBSITE_URL,
        about: { '@id': `${WEBSITE_URL}/#app` },
        publisher: { '@id': `${WEBSITE_URL}/#author` },
      },
    ],
  }
  return (
    // The font variables go on <html> so the --font-sans theme token, which
    // is resolved at :root, can see them.
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="bg-canvas text-ink tracking-tight antialiased">
        <Analytics />
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
        <PillNav />
        <div className="flex min-h-screen w-full flex-col">
          <div className="relative mx-auto w-full max-w-6xl flex-1 px-4 pt-24 sm:pt-28">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
