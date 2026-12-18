import Link from 'next/link'
import { STORE_URL } from '@/lib/constants'

const LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#compare', label: 'Store vs GitHub' },
  { href: '/docs', label: 'Docs' },
]

export function PillNav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className="border-hairline/80 flex items-center gap-0.5 rounded-full border bg-white/70 p-1 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.15)] backdrop-blur-xl"
      >
        <Link
          href="/"
          className="hover:bg-surface-2 flex items-center gap-1.5 rounded-full py-1 pr-2.5 pl-1.5 transition-colors"
        >
          <img src="/holdem-icon.svg" alt="" width={22} height={22} />
          <span className="font-medium">Holdem</span>
        </Link>
        <span aria-hidden className="bg-hairline mx-0.5 h-4 w-px" />
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={
              'text-ink-muted hover:bg-surface-2 hover:text-ink rounded-full px-2.5 py-1 transition-colors' +
              (l.label === 'Store vs GitHub' ? ' hidden sm:block' : '')
            }
          >
            {l.label}
          </Link>
        ))}
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get Holdem from the Microsoft Store"
          className="bg-ink hover:bg-ink/85 ml-0.5 rounded-full px-3 py-1 font-medium text-white transition-colors"
        >
          Get
        </a>
      </nav>
    </header>
  )
}
