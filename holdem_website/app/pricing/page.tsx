import type { Metadata } from 'next'
import Link from 'next/link'
import { GetHoldem } from '../components/get-holdem'
import {
  OSS_SECTION_PATH,
  STORE_PRICE,
  STORE_TRIAL,
  STORE_URL,
} from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Pricing',
  description: `Holdem is a ${STORE_PRICE} one-time purchase on the Microsoft Store, with a ${STORE_TRIAL}. A free, open-source version with fewer features is also available. Compare it with Dropover Pro ($6.99), Yoink ($8.99), Dropshelf Pro, and DropPoint.`,
  alternates: {
    canonical: 'https://holdem.iamzub.in/pricing',
  },
  openGraph: {
    title: 'Pricing | Holdem',
    description: `${STORE_PRICE} one-time on the Microsoft Store, with a ${STORE_TRIAL}. See how it compares.`,
    url: 'https://holdem.iamzub.in/pricing',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem pricing',
      },
    ],
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does Holdem cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `The Microsoft Store version is a one-time purchase of ${STORE_PRICE} in the US, with a ${STORE_TRIAL}. When the trial ends, Windows stops opening Holdem and offers to buy it. Prices in other regions are set by the Store. There is no subscription. A free, open-source version without edge peek is also available.`,
      },
    },
    {
      '@type': 'Question',
      name: 'What do I get in the Store version?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every new feature, starting with edge peek and a new app icon, and updates through the Microsoft Store. The open-source version has no edge peek. It keeps the features it has today and only gets bug fixes.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much do Dropover and Yoink cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Per their Mac App Store listings, Dropover Pro is a $6.99 one-time in-app purchase and Yoink is a $8.99 one-time purchase. Both are Mac-only. Prices may change, so check the listings.',
      },
    },
  ],
}

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <p className="text-ink-subtle mt-6 text-sm font-medium tracking-widest uppercase">
        Pricing
      </p>
      <h1 className="mb-3 text-3xl font-bold md:text-4xl">
        {STORE_PRICE} once. No subscription.
      </h1>
      <p className="text-ink-muted">
        Holdem is a one-time purchase on the{' '}
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Microsoft Store
        </a>
        , with a {STORE_TRIAL}. When the trial ends, Windows stops opening
        Holdem and offers to buy it. The price shown is in US dollars; the Store
        sets the price in other regions. The Store version gets every new
        feature and updates through the Store.
      </p>
      <p className="text-ink-muted mt-4">
        A free{' '}
        <Link href={OSS_SECTION_PATH} className="underline">
          open-source version
        </Link>{' '}
        without edge peek is also available on GitHub.
      </p>
      <p className="text-ink-muted mt-4">
        If you are comparing shelves, here is what the alternatives cost. We
        checked in September 2026, so confirm on the official listing before
        buying.
      </p>

      <div className="border-hairline mt-8 overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-1 text-ink-subtle">
            <tr>
              <th className="px-4 py-3 font-medium">App</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Platform</th>
            </tr>
          </thead>
          <tbody className="divide-hairline divide-y">
            <tr>
              <td className="px-4 py-3 font-medium">Holdem</td>
              <td className="px-4 py-3">
                {STORE_PRICE} one-time on the Microsoft Store, with a{' '}
                {STORE_TRIAL}. A free, open-source version without edge peek is
                also available.
              </td>
              <td className="px-4 py-3">Windows 10/11</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Dropover</td>
              <td className="px-4 py-3">
                Free download, 14-day full trial, then 3-second wait unless you
                buy{' '}
                <a
                  href="https://apps.apple.com/us/app/dropover-easier-drag-drop/id1355679052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Dropover Pro ($6.99, one-time, Mac App Store)
                </a>
              </td>
              <td className="px-4 py-3">macOS only</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Yoink</td>
              <td className="px-4 py-3">
                <a
                  href="https://eternalstorms.at/yoink/mac/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  $8.99 one-time
                </a>{' '}
                (Mac App Store / direct / Setapp), free trial on the developer
                site
              </td>
              <td className="px-4 py-3">macOS only</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Dropshelf</td>
              <td className="px-4 py-3">
                Free with a 3-second wait;{' '}
                <a
                  href="https://apps.microsoft.com/detail/9mzpc6p14l7n"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Dropshelf Pro
                </a>{' '}
                is a one-time in-app purchase. Check the Microsoft Store listing
                for the current price
              </td>
              <td className="px-4 py-3">Windows</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">DropPoint</td>
              <td className="px-4 py-3">
                Free, open-source (
                <a
                  href="https://github.com/GameGodS3/DropPoint"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  GPL-3.0
                </a>
                )
              </td>
              <td className="px-4 py-3">Windows / macOS / Linux</td>
            </tr>
          </tbody>
        </table>
      </div>

      <GetHoldem className="mt-12" />

      <hr className="my-10" />
      <p className="text-ink-subtle text-sm">
        <Link href="/download">Download</Link> •{' '}
        <Link href="/changelog">Changelog</Link> •{' '}
        <Link href="/">Homepage →</Link>
      </p>
    </main>
  )
}
