import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Download, Minus } from 'lucide-react'
import { ButtonLink } from '../components/ui/button'
import { StoreBadge } from '../components/store-badge'
import {
  DOWNLOAD_URL_FALLBACK,
  GITHUB_REPO,
  STORE_PRICE,
  STORE_TRIAL,
} from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Download Holdem for Windows',
  description: `Get Holdem from the Microsoft Store: a drag-and-drop file shelf for Windows 10 and 11, ${STORE_PRICE} one-time purchase with a ${STORE_TRIAL}. A free, open-source version with fewer features is also available.`,
  alternates: {
    canonical: 'https://holdem.iamzub.in/download',
  },
  openGraph: {
    title: 'Download Holdem for Windows',
    description:
      'Get Holdem from the Microsoft Store. A free, open-source version with fewer features is also available.',
    url: 'https://holdem.iamzub.in/download',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem, a drag-and-drop file shelf for Windows',
      },
    ],
    type: 'website',
  },
}

// Store-only rows come from the holdem-pro CHANGELOG (1.0.0).
const ROWS: { label: string; store: boolean; oss: boolean }[] = [
  { label: 'Shake to open, Win+Shift+H, tray menu', store: true, oss: true },
  { label: 'Several shelves, reopen closed ones', store: true, oss: true },
  {
    label: 'Space preview, copy, ZIP, pin, undo',
    store: true,
    oss: true,
  },
  { label: 'Image resize and convert', store: true, oss: true },
  { label: 'Edge peek', store: true, oss: false },
  { label: 'New app icon', store: true, oss: false },
  { label: 'New features from here on', store: true, oss: false },
]

function Mark({ on }: { on: boolean }) {
  return on ? (
    <Check aria-label="Yes" className="text-ink mx-auto size-4" />
  ) : (
    <Minus aria-label="No" className="text-ink-subtle/60 mx-auto size-4" />
  )
}

export default function DownloadPage() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <div className="flex flex-col items-center text-center">
        <img
          src="/holdem-icon.svg"
          alt=""
          width={72}
          height={72}
          className="drop-shadow-[0_12px_20px_rgb(68_80_191/0.25)]"
        />
        <h1 className="mt-6 text-4xl leading-[1.05] font-light tracking-[-0.04em] sm:text-6xl">
          Get Holdem
          <br />
          <span className="text-ink-subtle">for Windows.</span>
        </h1>
        <p className="text-ink-muted mt-6 max-w-lg leading-relaxed">
          The Microsoft Store version gets every new feature and updates through
          the Store. It&apos;s a one-time purchase of {STORE_PRICE} in the US,
          with a {STORE_TRIAL}.
        </p>
        <StoreBadge className="mt-8" height={56} />
        <p className="text-ink-subtle mt-3 text-xs">
          Windows 10 version 1809 or later, or Windows 11, 64-bit
        </p>
      </div>

      <h2 className="mt-20 text-center text-2xl font-light tracking-[-0.03em] sm:text-3xl">
        What each version has
      </h2>
      <div className="border-hairline mt-8 overflow-hidden rounded-2xl border bg-white/60">
        <table className="w-full text-left text-sm">
          <thead className="text-ink-subtle border-hairline border-b">
            <tr>
              <th className="px-4 py-3 font-normal sm:px-5">
                <span className="sr-only">Feature</span>
              </th>
              <th className="text-ink w-24 px-2 py-3 text-center font-medium sm:w-32">
                Store
              </th>
              <th className="w-24 px-2 py-3 text-center font-normal sm:w-32">
                Open source
              </th>
            </tr>
          </thead>
          <tbody className="divide-hairline divide-y">
            {ROWS.map((r) => (
              <tr key={r.label}>
                <td className="text-ink-muted px-4 py-3 sm:px-5">{r.label}</td>
                <td className="px-2 py-3">
                  <Mark on={r.store} />
                </td>
                <td className="px-2 py-3">
                  <Mark on={r.oss} />
                </td>
              </tr>
            ))}
            <tr>
              <td className="text-ink-muted px-4 py-3 sm:px-5">Price</td>
              <td className="text-ink px-2 py-3 text-center">{STORE_PRICE}</td>
              <td className="text-ink-subtle px-2 py-3 text-center">Free</td>
            </tr>
          </tbody>
        </table>
      </div>

      <section
        id="open-source"
        className="border-hairline mt-16 rounded-2xl border p-6 sm:p-8"
      >
        <h2 className="text-lg font-medium">Open-source version</h2>
        <p className="text-ink-subtle mt-1 text-sm">Free · MIT license</p>
        <p className="text-ink-muted mt-4 text-sm leading-relaxed">
          The GitHub build has no edge peek, so you open the shelf with a shake
          or the hotkey. It gets bug fixes but no new features. It checks GitHub
          for updates and asks before installing one. If you later install the
          Store version, it closes the GitHub copy when it starts.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink
            variant="secondary"
            size="sm"
            href={DOWNLOAD_URL_FALLBACK}
            download
          >
            <Download className="size-4" /> Download the open-source version
            (.exe, x64)
          </ButtonLink>
          <a
            href={`${GITHUB_REPO}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-subtle hover:text-ink text-sm underline"
          >
            All releases and source
          </a>
        </div>
      </section>

      <h2 className="mt-16 mb-4 text-xl font-medium">Install</h2>
      <ol className="text-ink-muted list-decimal space-y-2 pl-6">
        <li>
          Click <strong>Get it from Microsoft</strong> above, then start the
          free trial or buy Holdem in the Store.
        </li>
        <li>Holdem starts in the system tray and starts with Windows.</li>
        <li>
          Start dragging a file. The shelf peeks in from the nearest screen
          edge. See the{' '}
          <Link href="/docs" className="underline">
            docs
          </Link>{' '}
          for the rest.
        </li>
      </ol>
    </main>
  )
}
