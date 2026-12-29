import Link from 'next/link'
import { GITHUB_REPO, STORE_URL } from '@/lib/constants'

const LINKS = [
  { href: '/download', label: 'Download' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/docs', label: 'Docs' },
  { href: '/guides', label: 'Guides' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/vs', label: 'Comparisons' },
]

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-hairline mt-32 flex flex-col items-center gap-5 border-t py-10 text-center text-xs sm:flex-row sm:justify-between sm:text-left">
      <p className="text-ink-subtle flex items-center gap-2">
        <img src="/holdem-icon.svg" alt="" width={16} height={16} />© {year}{' '}
        Holdem. Made by{' '}
        <a href="https://iamzub.in" className="hover:text-ink underline">
          Zubin
        </a>
        .
      </p>
      <nav
        aria-label="Footer"
        className="flex flex-wrap justify-center gap-x-4 gap-y-2"
      >
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-muted hover:text-ink"
        >
          Microsoft Store
        </a>
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="text-ink-subtle hover:text-ink"
          >
            {l.label}
          </Link>
        ))}
        <a
          href={GITHUB_REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-subtle hover:text-ink"
        >
          GitHub
        </a>
        <a
          href={`${GITHUB_REPO}/issues/new`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-subtle hover:text-ink"
        >
          Contact
        </a>
      </nav>
    </footer>
  )
}
