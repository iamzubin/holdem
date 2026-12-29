import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Compare Holdem vs Dropover, Yoink, Dropshelf & DropPoint',
  description:
    'See how Holdem, a drag-and-drop shelf for Windows on the Microsoft Store, compares with Dropover, Yoink, Dropshelf, DropPoint and Tokri.',
  alternates: {
    canonical: 'https://holdem.iamzub.in/vs',
  },
}

const COMPARISONS = [
  {
    href: '/vs/dropover',
    title: 'Holdem vs Dropover',
    blurb:
      'Dropover is Mac-only ($6.99 Pro). Holdem gives you the same shelf on Windows.',
  },
  {
    href: '/vs/yoink',
    title: 'Holdem vs Yoink',
    blurb:
      'Yoink is Mac-only ($8.99). Holdem gives you the same shelf on Windows.',
  },
  {
    href: '/vs/dropshelf',
    title: 'Holdem vs Dropshelf',
    blurb:
      'Dropshelf makes free users wait 3 seconds. Holdem has no wait timer, plus edge peek and Outlook drops.',
  },
  {
    href: '/vs/droppoint',
    title: 'Holdem vs DropPoint',
    blurb:
      'Tauri and Rust vs Electron, shake vs Shift+CapsLock, and new features vs no release since 2022.',
  },
  {
    href: '/vs/tokri',
    title: 'Holdem vs Tokri',
    blurb:
      'Tokri is free and cross-platform. Holdem adds edge peek, a hotkey, several shelves and Outlook drops.',
  },
  {
    href: '/vs/dropit',
    title: 'Holdem vs DropIt',
    blurb:
      'DropIt sorts files into folders by rules. Holdem holds files while you move between windows. Different jobs.',
  },
]

export default function VsIndex() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <h1 className="mt-6 text-2xl font-bold">Compare Holdem</h1>
      <p className="text-ink-muted mt-2">
        See how Holdem compares with other drag-and-drop shelves, and with
        DropIt, a file sorter.
      </p>
      <div className="mt-6 grid gap-3">
        {COMPARISONS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="border-hairline hover:bg-surface-1 rounded-xl border p-4"
          >
            <div className="font-medium">{c.title}</div>
            <div className="text-ink-subtle text-sm">{c.blurb}</div>
          </Link>
        ))}
      </div>
    </main>
  )
}
