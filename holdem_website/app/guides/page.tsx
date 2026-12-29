import type { Metadata } from 'next'
import Link from 'next/link'
import { GetHoldem } from '../components/get-holdem'
import { seoMetadata } from '../components/seo-article'

export const metadata: Metadata = seoMetadata({
  path: '/guides',
  title: 'Holdem guides: moving files on Windows',
  description:
    'Guides for moving files on Windows 10 and 11: which app suits which job, moving files between windows, collecting files from several folders, and dragging Outlook emails and attachments.',
  keywords: [
    'Holdem guides',
    'move files Windows guide',
    'drag and drop tips Windows',
    'apps for moving files Windows',
  ],
})

const GUIDES = [
  {
    href: '/guides/apps-for-moving-files-windows',
    title: 'Apps for moving files on Windows',
    blurb:
      'File managers, copy tools, sorters, search and shelves, sorted by the kind of move each one suits.',
  },
  {
    href: '/guides/move-files-between-windows',
    title: 'Move files between windows',
    blurb:
      'Drop files on the shelf, switch windows, then drag them out. No side-by-side windows.',
  },
  {
    href: '/guides/collect-files-from-several-folders',
    title: 'Collect files from several folders',
    blurb:
      'Pick files as you browse a big folder tree, then drag them all out at once.',
  },
  {
    href: '/guides/attach-files-from-different-folders',
    title: 'Attach files from different folders to one email',
    blurb:
      'The Attach dialog selects files in one folder at a time. Four ways around it.',
  },
  {
    href: '/guides/drag-outlook-emails-and-attachments',
    title: 'Drag Outlook emails and attachments',
    blurb:
      'Take attachments and whole emails from classic Outlook into a chat, an email or a folder.',
  },
]

export default function GuidesIndex() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <h1 className="mt-6 text-3xl font-light tracking-[-0.03em] md:text-5xl">
        Guides
      </h1>
      <p className="text-ink-muted mt-3">
        Short walkthroughs for moving files on Windows with Holdem. New to
        shelves? Start with{' '}
        <Link href="/drag-and-drop-shelf-windows" className="underline">
          what a drag and drop shelf is
        </Link>
        .
      </p>
      <div className="mt-8 grid gap-3">
        {GUIDES.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            className="border-hairline hover:bg-surface-1 rounded-xl border p-4"
          >
            <div className="font-medium">{g.title}</div>
            <div className="text-ink-subtle text-sm">{g.blurb}</div>
          </Link>
        ))}
      </div>
      <GetHoldem className="mt-14" />
    </main>
  )
}
