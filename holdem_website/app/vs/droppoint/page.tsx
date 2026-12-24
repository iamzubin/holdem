import type { Metadata } from 'next'
import Link from 'next/link'
import { GetHoldem } from '../../components/get-holdem'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Holdem vs DropPoint: DropPoint Alternative for Windows',
  description:
    'Holdem vs DropPoint: Tauri and Rust vs Electron, mouse shake and edge peek vs Shift+CapsLock, active development vs no release since 2022. Compare what each takes, shelves, price and platforms.',
  keywords: [
    'Holdem vs DropPoint',
    'DropPoint alternative',
    'DropPoint alternative Windows',
    'DropPoint Windows',
  ],
  alternates: {
    canonical: 'https://holdem.iamzub.in/vs/droppoint',
  },
  openGraph: {
    title: 'Holdem vs DropPoint: DropPoint Alternative for Windows',
    description:
      'Tauri and Rust vs Electron, shake vs Shift+CapsLock, active development vs no release since 2022. Full Holdem vs DropPoint comparison.',
    url: 'https://holdem.iamzub.in/vs/droppoint',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem vs DropPoint comparison, a file shelf for Windows',
      },
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@iamzub_in',
    creator: '@iamzub_in',
    title: 'Holdem vs DropPoint: DropPoint Alternative for Windows',
    description:
      'Tauri and Rust vs Electron, shake vs Shift+CapsLock. Full comparison.',
    images: ['/og.png'],
  },
}

const faqs = [
  {
    q: 'Is DropPoint still maintained?',
    a: 'Only now and then. There has been no new release since v1.2.1 (September 2022), though the default branch got an August 2026 update (Electron 21 to 43, Node 22, CI). It still works day to day, but releases are rare. Holdem is under active development and gets new features through the Microsoft Store.',
  },
  {
    q: 'How do Holdem and DropPoint differ technically?',
    a: 'DropPoint is built on Electron and Node.js, and its release installers are about 54 to 78MB per asset. Holdem is built with Tauri and Rust, which use the Windows system webview instead of bundling Chromium. DropPoint is free and open source under GPL-3.0. Holdem is a one-time purchase on the Microsoft Store. A free, open-source version without edge peek is also available.',
  },
  {
    q: 'How do you open each shelf?',
    a: 'DropPoint: press Shift+CapsLock anywhere (Shift+Tab on macOS) or click the tray icon. It has no mouse-shake gesture. Holdem: shake the mouse while dragging, or press Win+Shift+H, and the shelf opens at the pointer. Edge peek also brings the shelf in from the nearest screen edge as soon as you start dragging a file.',
  },
  {
    q: 'Does DropPoint work across virtual desktops?',
    a: 'Only with manual setup on Windows. Its README tells you to open Task view, right-click the window, and tick "Show this window on all desktops". On other systems the window follows you by default. Holdem opens the shelf at the pointer when you shake or press the hotkey, so there is no window to pin first.',
  },
  {
    q: 'What content can each hold?',
    a: 'DropPoint holds files and folders. Holdem holds files, folders, links (saved as internet shortcut files), text snippets, web images, chat images, emails and attachments from classic Outlook, and files dragged out of ZIP folders, 7-Zip or WinRAR.',
  },
  {
    q: 'Which shelf should I pick?',
    a: 'If you need one free, open-source tool across Windows, macOS and Linux, pick DropPoint. If you are on Windows and want shake-to-open, edge peek, browser and Outlook drops, and several named shelves, Holdem is a one-time purchase on the Microsoft Store.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function VsDroppointPage() {
  return (
    <main className="mx-auto max-w-3xl py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <article className="prose prose-headings:tracking-tight prose-a:text-primary-hover mt-6 max-w-none">
        <p className="text-ink-subtle text-sm font-medium tracking-widest uppercase">
          Compare • Holdem vs DropPoint
        </p>
        <h1 className="!mb-3 text-3xl font-bold md:text-4xl">
          Holdem vs DropPoint: DropPoint Alternative for Windows
        </h1>
        <p className="lead text-ink-muted">
          DropPoint deserves respect. It is a free, open-source shelf that
          brought the Dropover idea to Windows, macOS and Linux years ago, and
          it has about 1,000 GitHub stars. But its last release was v1.2.1 in
          September 2022. An August 2026 commit moved it from Electron 21 to 43
          without a new release. It runs on Electron, and you open it with a
          Shift+CapsLock chord. Holdem is an actively maintained shelf for
          Windows that opens when you shake the mouse or start a drag.
        </p>

        <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
          <strong>Verdict:</strong> Need one free shelf across Windows, Mac and
          Linux right now? DropPoint still does the job. On Windows alone,
          Holdem does more. It opens with a shake, a hotkey or edge peek instead
          of Shift+CapsLock, takes links, text, web images and Outlook emails,
          keeps several named shelves, and is still getting new features. Holdem
          is a one-time purchase on the Microsoft Store.
        </div>

        <h2>Holdem vs DropPoint: side-by-side</h2>
        <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-1 text-ink-subtle">
              <tr>
                <th className="px-4 py-3 font-medium">Feature</th>
                <th className="px-4 py-3 font-medium">Holdem</th>
                <th className="px-4 py-3 font-medium">DropPoint</th>
              </tr>
            </thead>
            <tbody className="divide-hairline divide-y">
              <tr>
                <td className="px-4 py-3 font-medium">Pricing &amp; license</td>
                <td className="px-4 py-3">
                  {STORE_PRICE} one-time on the Microsoft Store, with a{' '}
                  {STORE_TRIAL}. A free, open-source version without edge peek
                  is also available.
                </td>
                <td className="px-4 py-3">Free, open-source (GPL-3.0)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Platforms</td>
                <td className="px-4 py-3">
                  Windows 10 (version 1809 or later) and 11, 64-bit
                </td>
                <td className="px-4 py-3">Windows, macOS, Linux</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Tech stack &amp; size</td>
                <td className="px-4 py-3">
                  Tauri and Rust, using the Windows system webview instead of
                  bundling Chromium
                </td>
                <td className="px-4 py-3">
                  Electron and Node.js; release installers run about 54 to 78MB
                  per asset
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Opening the shelf</td>
                <td className="px-4 py-3">
                  Mouse shake while dragging or Win+Shift+H, both at the
                  pointer; tray icon menu
                </td>
                <td className="px-4 py-3">
                  Shift+CapsLock anywhere (Shift+Tab on macOS) or tray icon; no
                  shake gesture
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Edge peek</td>
                <td className="px-4 py-3">
                  When you start dragging a file, the shelf leans in, half
                  hidden, from the screen edge nearest the pointer. On by
                  default.
                </td>
                <td className="px-4 py-3">No</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">What it takes</td>
                <td className="px-4 py-3">
                  Files, folders, links (as internet shortcuts), text snippets,
                  web images, chat images, emails and attachments from classic
                  Outlook, files from ZIP folders, 7-Zip and WinRAR
                </td>
                <td className="px-4 py-3">Files and folders</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Several named shelves</td>
                <td className="px-4 py-3">
                  Yes. One shelf per task, shown as tabs. Switch with Ctrl+Tab
                  and move items between them.
                </td>
                <td className="px-4 py-3">
                  Multiple instances; each new instance opens at the mouse
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Reopen closed shelves</td>
                <td className="px-4 py-3">
                  Ctrl+Shift+T or a tab&apos;s right-click menu; Holdem keeps a
                  closed shelf for 7 days
                </td>
                <td className="px-4 py-3">Not listed in the sources below</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">
                  Full-screen and per-app suppression
                </td>
                <td className="px-4 py-3">
                  Shaking is off by default in drawing, 3D and CAD apps, and you
                  can turn it off for any app. Edge peek stays away in
                  full-screen apps and while you move windows.
                </td>
                <td className="px-4 py-3">
                  Not needed: it opens only on its hotkey or tray icon
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Languages</td>
                <td className="px-4 py-3">25</td>
                <td className="px-4 py-3">Not listed in the sources below</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Microsoft Store</td>
                <td className="px-4 py-3">Yes, one-time purchase</td>
                <td className="px-4 py-3">
                  No. Download from GitHub releases.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Virtual desktops</td>
                <td className="px-4 py-3">
                  The shelf opens at the pointer, so there is no window to pin
                </td>
                <td className="px-4 py-3">
                  Windows needs a manual Task view step (&quot;Show this window
                  on all desktops&quot;)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Maintenance</td>
                <td className="px-4 py-3">
                  Active. Holdem gets new features, and the Microsoft Store
                  installs updates.
                </td>
                <td className="px-4 py-3">
                  Slow. No release since v1.2.1 (Sep 2022); Aug 2026 branch
                  update.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Design</td>
                <td className="px-4 py-3">
                  Light, dark or system theme; Mica backdrop on Windows 11
                </td>
                <td className="px-4 py-3">
                  Functional multi-window Electron UI (taste differs, so try
                  both)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Weight: why the stack matters in a tray app</h2>
        <p>
          A shelf runs in the background all day, so its runtime matters.
          DropPoint is an Electron app, built on the same Chromium and Node base
          as Slack and VS Code. Its own release page shows the cost: a Windows
          zip around 77MB and a macOS dmg up to about 79MB. That is fine for a
          main app, but heavy for a utility that holds three files for thirty
          seconds. Holdem is built with Tauri and Rust. It uses the Windows
          system webview instead of shipping its own copy of Chromium.
        </p>

        <h2>Opening the shelf: shake and edge peek vs Shift+CapsLock</h2>
        <p>
          This is the gap you feel every day. With DropPoint you press{' '}
          <code>Shift + Caps Lock</code>, a chord that collides with typing
          habits, or find the tray icon. On Windows, if you use virtual
          desktops, you first have to pin the window across desktops in Task
          view. With Holdem you shake the mouse while you are already dragging,
          and the shelf opens at the pointer. You can also press Win+Shift+H.
          Edge peek brings the shelf in from the nearest screen edge as soon as
          you start dragging a file. Drag onto it to bring it out and drop.
          Shaking is off by default in drawing, 3D and CAD apps, and edge peek
          stays away in full-screen apps.
        </p>

        <h2>Maintenance: releases vs branch activity</h2>
        <p>
          Software falls behind when operating systems move on. DropPoint&apos;s
          public record shows v1.2.1 released in September 2022, no release
          since, one August 2026 modernization commit (Electron 21 to 43, Node
          22, CI) and 26 open issues. Windows 11 changes, new browsers and HiDPI
          quirks land in an app that gets patched now and then. That is not an
          attack. Open-source maintainers move on, and the GPL code stays
          available for anyone to fork. But if you want a shelf to rely on every
          day, an app that still ships new features is the safer bet. Holdem
          gets new features, and the Microsoft Store keeps it up to date.
        </p>

        <h2>Where DropPoint honestly wins</h2>
        <p>
          Cross-platform support and price. If your work spans Windows, macOS
          and Linux, DropPoint is the only free, open-source shelf that covers
          all three. Its multiple-instances model suits people who keep several
          staging piles open. DropPoint is also free and open source under
          GPL-3.0. Holdem is a one-time purchase on the Microsoft Store. A free,
          open-source version without edge peek is also available.
        </p>

        <GetHoldem className="not-prose mt-6" />

        <h2>FAQ: Holdem vs DropPoint</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          <li>
            <a
              href="https://github.com/GameGodS3/DropPoint"
              target="_blank"
              rel="noopener noreferrer"
            >
              DropPoint on GitHub
            </a>
            : GPL-3.0, Electron, Shift+CapsLock and Shift+Tab triggers, tray
            behavior, virtual desktop step
          </li>
          <li>
            <a
              href="https://github.com/GameGodS3/DropPoint/releases/tag/v1.2.0"
              target="_blank"
              rel="noopener noreferrer"
            >
              DropPoint v1.2.0 release assets
            </a>
            : installer sizes (about 54 to 79MB across platforms)
          </li>
          <li>
            <a
              href="https://droppoint.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              DropPoint homepage
            </a>
            : feature rundown, hotkey, tray
          </li>
        </ul>

        <hr />
        <p className="text-ink-subtle text-sm">
          Also: <Link href="/vs/dropshelf">Holdem vs Dropshelf</Link> •{' '}
          <Link href="/vs/dropover">Holdem vs Dropover</Link> •{' '}
          <Link href="/vs/yoink">Holdem vs Yoink</Link> •{' '}
          <Link href="/">Go to homepage →</Link>
        </p>
      </article>
    </main>
  )
}
