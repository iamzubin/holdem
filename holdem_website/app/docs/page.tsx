import type { Metadata } from 'next'
import Link from 'next/link'
import { OSS_SECTION_PATH, STORE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Docs: how to use Holdem on Windows',
  description:
    'Holdem docs: install the file shelf for Windows, open it with edge peek, a mouse shake or the hotkey, stash files, and drop them anywhere.',
  alternates: {
    canonical: 'https://holdem.iamzub.in/docs',
  },
  openGraph: {
    title: 'Docs: how to use Holdem on Windows',
    description: 'Install, summon, stash, drop. The Holdem quick-start guide.',
    url: 'https://holdem.iamzub.in/docs',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem docs: how to use the file shelf',
      },
    ],
    type: 'website',
  },
}

export default function DocsPage() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <p className="text-ink-subtle mt-6 text-sm font-medium tracking-widest uppercase">
        Docs
      </p>
      <h1 className="mb-3 text-3xl font-bold md:text-4xl">How to use Holdem</h1>
      <p className="text-ink-muted">
        Holdem is a floating shelf for Windows. Stash files mid-drag, let go of
        the mouse, go anywhere, then drag them out. Here is the whole workflow.
      </p>

      <h2 className="mt-10 mb-4 text-2xl font-bold">1. Install</h2>
      <p className="text-ink-muted">
        Get Holdem from the{' '}
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Microsoft Store
        </a>{' '}
        (Windows 10 version 1809 or later, or Windows 11, 64-bit). It starts in
        the system tray and starts with Windows; you can turn that off in
        Settings. The{' '}
        <Link href={OSS_SECTION_PATH} className="underline">
          open-source version
        </Link>{' '}
        works the same way but has no edge peek, so you open the shelf with a
        shake or the hotkey.
      </p>

      <h2 className="mt-10 mb-4 text-2xl font-bold">2. Open the shelf</h2>
      <ul className="text-ink-muted list-disc space-y-2 pl-6">
        <li>
          <strong>Edge peek</strong> (Store version): start dragging a file and
          the shelf leans in, half hidden, from the nearest screen edge. Drag
          onto it to bring it out. Drag elsewhere and it slides away; return to
          its spot to call it back. Turn it off in Settings &gt; Edge peek.
        </li>
        <li>
          <strong>Shake</strong> the mouse while dragging to open the shelf at
          the pointer. Shaking is off by default in drawing, 3D and CAD apps.
        </li>
        <li>
          Press <strong>Win+Shift+H</strong>. You can change the hotkey in
          Settings.
        </li>
      </ul>

      <h2 className="mt-10 mb-4 text-2xl font-bold">
        3. Stash, navigate, drop
      </h2>
      <ol className="text-ink-muted list-decimal space-y-2 pl-6">
        <li>Drop the files you are dragging onto the shelf.</li>
        <li>
          Let go of the mouse. Switch folders, apps, desktops, or virtual
          desktops freely.
        </li>
        <li>
          Drag one item or the whole selection out of the shelf to where it
          goes.
        </li>
      </ol>

      <h2 className="mt-10 mb-4 text-2xl font-bold">What you can stash</h2>
      <ul className="text-ink-muted list-disc space-y-2 pl-6">
        <li>Files and folders from File Explorer or any app</li>
        <li>
          Images and links from your browser (links are saved as shortcuts
          without visiting the site)
        </li>
        <li>Text snippets, saved as text files</li>
        <li>
          Email attachments, and emails from classic Outlook as .msg files
        </li>
        <li>Images from chat apps</li>
        <li>Files from ZIP folders, 7-Zip or WinRAR</li>
        <li>Anything on your clipboard, with Ctrl+V</li>
      </ul>

      <h2 className="mt-10 mb-4 text-2xl font-bold">Tips</h2>
      <ul className="text-ink-muted list-disc space-y-2 pl-6">
        <li>Right-click the tray icon for settings and quick actions.</li>
        <li>
          Use the shelf to collect files from several folders, then drop them
          all at once.
        </li>
        <li>
          Comparing with another shelf? See{' '}
          <Link href="/vs/dropshelf" className="underline">
            Holdem vs Dropshelf
          </Link>
          ,{' '}
          <Link href="/vs/dropover" className="underline">
            Holdem vs Dropover
          </Link>
          ,{' '}
          <Link href="/vs/yoink" className="underline">
            Holdem vs Yoink
          </Link>
          , and{' '}
          <Link href="/vs/droppoint" className="underline">
            Holdem vs DropPoint
          </Link>
          .
        </li>
      </ul>

      <hr className="my-10" />
      <p className="text-ink-subtle text-sm">
        <Link href="/download">Download</Link> •{' '}
        <Link href="/pricing">Pricing</Link> • <Link href="/">Homepage →</Link>
      </p>
    </main>
  )
}
