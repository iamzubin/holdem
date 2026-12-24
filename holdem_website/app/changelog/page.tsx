import type { Metadata } from 'next'
import Link from 'next/link'
import { GITHUB_REPO, STORE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Changelog: Holdem release notes',
  description:
    'Holdem release notes for the Microsoft Store version and the open-source version on GitHub.',
  alternates: {
    canonical: 'https://holdem.iamzub.in/changelog',
  },
  openGraph: {
    title: 'Changelog: Holdem release notes',
    description: 'Holdem release notes for the Store and open-source versions.',
    url: 'https://holdem.iamzub.in/changelog',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem changelog',
      },
    ],
    type: 'website',
  },
}

export default function ChangelogPage() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <p className="text-ink-subtle mt-6 text-sm font-medium tracking-widest uppercase">
        Changelog
      </p>
      <h1 className="mb-3 text-3xl font-bold md:text-4xl">Release notes</h1>
      <p className="text-ink-muted">
        From 1.0.0, Holdem ships from the{' '}
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Microsoft Store
        </a>{' '}
        and its version numbers start again at 1. Earlier releases came from{' '}
        <a
          href={`${GITHUB_REPO}/releases`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          GitHub Releases
        </a>
        . The free open-source version on GitHub has no edge peek.
      </p>

      <div className="mt-8 space-y-4">
        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">1.0.2</h2>
            <span className="bg-lavender text-ink shrink-0 rounded-full px-3 py-1 text-xs font-medium">
              Microsoft Store
            </span>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">24 December 2026</p>
          <p className="text-ink-muted mt-2">
            A short tutorial on the first run, which you can replay from
            Settings &gt; General &gt; Tutorial. Drop an app from the Start
            menu, This PC or a library on the shelf to keep a shortcut to it.
            During a free trial, Settings shows the days left, and Holdem
            reminds you two days before the trial ends and again on the last
            day. Turning off &quot;Start Holdem when you sign in&quot; asks
            first.
          </p>
          <p className="text-ink-muted mt-2">
            The shelf no longer starts light grey with white text in dark mode.
            Shaking and edge peek work from maximized windows when the taskbar
            hides itself. A drop on the edge peek or a paste from the tray menu
            that fails now opens the shelf and says why. Pasting and copying
            wait up to half a second for another app that has the clipboard
            open.
          </p>
        </div>
        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">v3.3.1</h2>
            <span className="bg-success/15 text-success shrink-0 rounded-full px-3 py-1 text-xs font-medium">
              Open source
            </span>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">24 December 2026</p>
          <p className="text-ink-muted mt-2">
            Shaking a file opens the shelf from a maximized window when the
            taskbar hides itself or is on another monitor. Holdem took such
            windows for full screen. Full-screen apps still block shaking.
          </p>
          <a
            href={`${GITHUB_REPO}/releases/tag/3.3.1`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline"
          >
            View v3.3.1 on GitHub →
          </a>
        </div>
        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">1.0.1</h2>
            <span className="bg-lavender text-ink shrink-0 rounded-full px-3 py-1 text-xs font-medium">
              Microsoft Store
            </span>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">18 December 2026</p>
          <p className="text-ink-muted mt-2">
            The shelf can hide itself after a set time however it was opened,
            even while it holds items. Dragging items out can copy, move, or
            work like Explorer, and Undo puts moved items back. Items can also
            leave the shelf once you drag them out. All three are in Settings
            &gt; Shelf, and the defaults work as before. Items whose file was
            deleted or moved leave the shelf each time it opens, and starting
            with Windows no longer flashes an empty window. The Edge peek
            settings are translated into all 25 languages.
          </p>
        </div>
        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">v3.3.0</h2>
            <span className="bg-success/15 text-success shrink-0 rounded-full px-3 py-1 text-xs font-medium">
              Open source
            </span>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">18 December 2026</p>
          <p className="text-ink-muted mt-2">
            The shelf can hide itself after a set time however it was opened,
            and dragging items out can copy, move, or work like Explorer. Items
            whose file was deleted or moved leave the shelf each time it opens,
            and starting with Windows no longer flashes an empty window. Holding
            a drag against a screen edge no longer opens the shelf; shake or
            press the hotkey. With the Store version installed, the tray menu
            offers to switch to it and takes your shelves and settings along.
          </p>
          <a
            href={`${GITHUB_REPO}/releases/tag/3.3.0`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline"
          >
            View v3.3.0 on GitHub →
          </a>
        </div>
        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">1.0.0</h2>
            <span className="bg-lavender text-ink shrink-0 rounded-full px-3 py-1 text-xs font-medium">
              Microsoft Store
            </span>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">17 November 2026</p>
          <p className="text-ink-muted mt-2">
            Edge peek: when you start dragging a file, the shelf leans in, half
            hidden, from the screen edge nearest the pointer. Drag onto it to
            bring it out and drop. Drag elsewhere and it slides away; return to
            its spot to call it back. On by default; turn it off in Settings
            &gt; Edge peek. Also a new app icon. If the GitHub copy is also
            installed, the Store version closes it when it starts. Opening the
            shelf by holding a drag against a screen edge is gone; use edge
            peek, shake or the hotkey.
          </p>
        </div>
        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">v3.2.0</h2>
            <span className="bg-success/15 text-success shrink-0 rounded-full px-3 py-1 text-xs font-medium">
              Open source
            </span>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">
            See GitHub Releases for the full notes.
          </p>
          <p className="text-ink-muted mt-2">
            Multiple shelves you can close and reopen, a shelf that remembers
            its items across restarts, Space to preview, rename, image resize
            and convert, copy to a folder or ZIP, and pasting with Ctrl+V. Drops
            that can&apos;t be added now say why. Dragging out starts when you
            move, as in Explorer, and the item list closes when you switch apps
            instead of on a timer. Also an optional screen-edge trigger and
            translucent windows on Windows 11.
          </p>
          <a
            href={`${GITHUB_REPO}/releases/tag/3.2.0`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline"
          >
            View v3.2.0 on GitHub →
          </a>
        </div>

        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">v3.1.1</h2>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">
            See GitHub Releases for the full notes.
          </p>
          <p className="text-ink-muted mt-2">
            Bug-fix release for file drops: dropping large folders no longer
            freezes the shelf, files and images dropped from browsers and other
            apps land reliably, fixed blank thumbnails for some images, and
            fixed the popup shelf clipping the last row.
          </p>
          <a
            href={`${GITHUB_REPO}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline"
          >
            View v3.1.1 on GitHub →
          </a>
        </div>

        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">v3.1.0</h2>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">
            See GitHub Releases for the full notes.
          </p>
          <p className="text-ink-muted mt-2">
            Added comprehensive internationalization (i18n) support across 25
            languages with automatic browser locale detection and RTL layout.
            Upgraded native Windows OLE drag-and-drop target to support URL
            drops, text snippets, and browser-dragged images directly onto the
            shelf, with improved unlistener lifecycle handling.
          </p>
          <a
            href={`${GITHUB_REPO}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline"
          >
            View v3.1.0 on GitHub →
          </a>
        </div>

        <div className="border-hairline bg-surface-1 rounded-xl border p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold">v3.0.0</h2>
          </div>
          <p className="text-ink-subtle mt-1 text-sm">
            See GitHub Releases for the full notes.
          </p>
          <p className="text-ink-muted mt-2">
            Major Windows release featuring the floating file shelf, mouse-shake
            summon gesture, global hotkey, browser-image drops, system-tray
            integration, and auto-launch on startup.
          </p>
          <a
            href={`${GITHUB_REPO}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline"
          >
            View v3.0.0 on GitHub →
          </a>
        </div>
      </div>

      <hr className="my-10" />
      <p className="text-ink-subtle text-sm">
        <Link href="/download">Download</Link> •{' '}
        <Link href="/pricing">Pricing</Link> • <Link href="/">Homepage →</Link>
      </p>
    </main>
  )
}
