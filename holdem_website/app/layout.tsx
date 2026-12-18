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
    default: 'Holdem - Dropover for Windows',
    template: '%s | Holdem',
  },
  description:
    'Holdem is a drag-and-drop file shelf for Windows, on the Microsoft Store. Drop files on it, go to another folder, email or chat, then drag them out. The shelf peeks in from the screen edge when you start a drag.',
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
  ],
  alternates: {
    canonical: 'https://holdem.iamzub.in',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Holdem - Dropover for Windows',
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
    title: 'Holdem - Dropover for Windows',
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
        description:
          'Holdem is a floating drag-and-drop shelf for Windows. Drop files, images, links and text on it, go to another folder, email or chat, then drag them out. A one-time purchase on the Microsoft Store. A free, open-source version with fewer features is also available.',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'File management',
        operatingSystem: 'Windows 10 version 1809 or later, Windows 11 (x64)',
        softwareVersion: '1.0.0',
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
        offers: [
          {
            '@type': 'Offer',
            name: 'Microsoft Store',
            price: STORE_PRICE.replace('$', ''),
            priceCurrency: 'USD',
            url: STORE_LISTING_URL,
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            name: 'Open-source version on GitHub (fewer features)',
            price: '0',
            priceCurrency: 'USD',
            url: `${GITHUB_REPO}/releases`,
          },
        ],
        sameAs: [STORE_LISTING_URL, GITHUB_REPO],
        author: { '@id': `${WEBSITE_URL}/#author` },
        publisher: { '@id': `${WEBSITE_URL}/#author` },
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
