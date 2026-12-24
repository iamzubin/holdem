import type { Metadata } from 'next'
import Link from 'next/link'
import { GetHoldem } from '../../components/get-holdem'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Holdem vs Yoink: Yoink Alternative for Windows',
  description:
    'Yoink is Mac-only ($8.99). Holdem is a drag-and-drop shelf for Windows, a one-time purchase on the Microsoft Store. Compare how each opens, what it takes, shelves, price and platform.',
  keywords: [
    'Holdem vs Yoink',
    'Yoink Windows alternative',
    'Yoink alternative',
    'Yoink for Windows',
    'file shelf Windows',
  ],
  alternates: {
    canonical: 'https://holdem.iamzub.in/vs/yoink',
  },
  openGraph: {
    title: 'Holdem vs Yoink: Yoink Alternative for Windows',
    description:
      'Yoink is Mac-only ($8.99). Holdem gives you the same shelf workflow on Windows, from the Microsoft Store.',
    url: 'https://holdem.iamzub.in/vs/yoink',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem vs Yoink comparison, a file shelf for Windows',
      },
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@iamzub_in',
    creator: '@iamzub_in',
    title: 'Holdem vs Yoink: Yoink Alternative for Windows',
    description: 'Yoink is Mac-only. Holdem is the Windows equivalent.',
    images: ['/og.png'],
  },
}

const faqs = [
  {
    q: 'Is there a Yoink for Windows?',
    a: 'No. Yoink by Eternal Storms is macOS-only, and the Yoink app for iPhone and iPad is sold separately. Holdem is the closest equivalent built for Windows 10 and 11. It is a one-time purchase on the Microsoft Store.',
  },
  {
    q: 'How much does Yoink cost vs Holdem?',
    a: `Per the developer site and Mac App Store, Yoink is a $8.99 (US) one-time purchase, also available through Setapp, with a free trial on the developer website. Holdem is a one-time purchase on the Microsoft Store (${STORE_PRICE} in the US), with a ${STORE_TRIAL}. A free, open-source version without edge peek is also available.`,
  },
  {
    q: "Does Holdem work like Yoink's shelf?",
    a: 'The core workflow matches. Yoink shows a shelf at the screen edge, or at the cursor, when you start dragging. In Holdem, edge peek does something similar: when you start dragging a file, the shelf leans in, half hidden, from the screen edge nearest the pointer. You can also shake the mouse while dragging or press Win+Shift+H to open the shelf at the pointer. Drop files on it, go where you need to, and drag them out.',
  },
  {
    q: "Does Holdem have Yoink's clipboard history and Handoff?",
    a: "No. Yoink's clipboard history (with a Notification Center widget), file Stacks, and Handoff and Continuity Camera transfers with iOS devices are Apple-only features that Holdem does not copy. Holdem does let you preview any item with Space and add the clipboard to the shelf from its tray menu.",
  },
  {
    q: 'Which is lighter: Holdem or Yoink?',
    a: "Both are light apps on their own platforms. Yoink is a native Mac app, and Holdem is a small tray app for Windows built with Tauri and Rust. Neither is built on Electron, so neither carries Electron's memory overhead, unlike DropPoint.",
  },
  {
    q: 'Which should I choose?',
    a: 'If you use a Mac, Yoink is the proven classic, with more than a decade of refinement, deep macOS integration and a one-time price. If you use Windows, Yoink is not an option, and Holdem gives you the same drop-and-go shelf.',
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

export default function VsYoinkPage() {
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
          Compare • Holdem vs Yoink
        </p>
        <h1 className="!mb-3 text-3xl font-bold md:text-4xl">
          Holdem vs Yoink: Yoink Alternative for Windows
        </h1>
        <p className="lead text-ink-muted">
          Yoink is the classic Mac drag-and-drop shelf. It has been refined over
          many major versions and has deep macOS integration, but it has never
          had a Windows version. If you searched &quot;Yoink for Windows&quot;,
          Holdem is the closest match. It gives you the same drop-and-go shelf
          and is a one-time purchase on the Microsoft Store for Windows 10 and
          11.
        </p>

        <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
          <strong>Verdict:</strong> On a Mac, Yoink wins. $8.99 once buys a
          shelf, clipboard history, QuickLook and Handoff, refined over a
          decade. On Windows, Yoink is not an option, and Holdem covers the core
          workflow. You drop files on the shelf, go where you need to, and drag
          them out. Holdem is a one-time purchase on the Microsoft Store. There
          is no subscription.
        </div>

        <h2>Holdem vs Yoink: side-by-side</h2>
        <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-1 text-ink-subtle">
              <tr>
                <th className="px-4 py-3 font-medium">Feature</th>
                <th className="px-4 py-3 font-medium">Holdem</th>
                <th className="px-4 py-3 font-medium">Yoink</th>
              </tr>
            </thead>
            <tbody className="divide-hairline divide-y">
              <tr>
                <td className="px-4 py-3 font-medium">Platform</td>
                <td className="px-4 py-3">
                  Windows 10 (version 1809 or later) and 11, 64-bit
                </td>
                <td className="px-4 py-3">
                  macOS 10.13+ (native Mac app; iOS and iPad app sold
                  separately)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Pricing</td>
                <td className="px-4 py-3">
                  {STORE_PRICE} one-time on the Microsoft Store, with a{' '}
                  {STORE_TRIAL}. A free, open-source version without edge peek
                  is also available.
                </td>
                <td className="px-4 py-3">
                  $8.99 (US) one-time from the Mac App Store, direct, or Setapp;
                  free trial on the developer site
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Opening the shelf</td>
                <td className="px-4 py-3">
                  Mouse shake while dragging or Win+Shift+H, both at the
                  pointer; tray icon menu with &quot;Add clipboard to
                  shelf&quot;
                </td>
                <td className="px-4 py-3">
                  Appears at the screen edge (or cursor) when dragging; keyboard
                  shortcut with long-press recall and double-press clipboard
                  save
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Edge peek</td>
                <td className="px-4 py-3">
                  When you start dragging a file, the shelf leans in, half
                  hidden, from the screen edge nearest the pointer. On by
                  default.
                </td>
                <td className="px-4 py-3">
                  Shelf can sit at the screen edge and slide in while you drag
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">What it takes</td>
                <td className="px-4 py-3">
                  Files, folders, links (as internet shortcuts), text snippets,
                  web images, chat images, emails and attachments from classic
                  Outlook, files from ZIP folders, 7-Zip and WinRAR
                </td>
                <td className="px-4 py-3">
                  Nearly anything you can drag: Finder files, app content, web
                  images, text snippets
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Several named shelves</td>
                <td className="px-4 py-3">
                  Yes. One shelf per task, shown as tabs. Switch with Ctrl+Tab
                  and move items between them.
                </td>
                <td className="px-4 py-3">
                  One shelf; multiple items stack automatically and can be split
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Reopen closed shelves</td>
                <td className="px-4 py-3">
                  Ctrl+Shift+T or a tab&apos;s right-click menu; Holdem keeps a
                  closed shelf for 7 days
                </td>
                <td className="px-4 py-3">
                  Long-press the shortcut to recall files you already dragged
                  out
                </td>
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
                <td className="px-4 py-3">Per-app ignore list</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Languages</td>
                <td className="px-4 py-3">25</td>
                <td className="px-4 py-3">8+</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Microsoft Store</td>
                <td className="px-4 py-3">Yes, one-time purchase</td>
                <td className="px-4 py-3">
                  No. Mac App Store, direct, Setapp.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Move/copy semantics</td>
                <td className="px-4 py-3">
                  Drag out to copy into place; Ctrl+C copies items as files, or
                  copy to a folder
                </td>
                <td className="px-4 py-3">
                  Finder-like: ⌥ force-copies, ⌘ force-moves
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">
                  Previews &amp; history
                </td>
                <td className="px-4 py-3">
                  Space preview with arrow keys to step through items; no
                  clipboard history
                </td>
                <td className="px-4 py-3">
                  Icon and pinnable QuickLook previews; clipboard history widget
                  with pin and search; password managers excluded by default
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Cross-device</td>
                <td className="px-4 py-3">None</td>
                <td className="px-4 py-3">
                  Handoff between Macs, iPhones and iPads running Yoink;
                  Continuity Camera import; Share extension, Services, Quick
                  Action, Terminal and Automator support
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Customization</td>
                <td className="px-4 py-3">
                  Hotkey, light, dark or system theme, start with Windows
                </td>
                <td className="px-4 py-3">
                  Shelf size and position (6 spots), appearance timing, ignored
                  apps
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">App type</td>
                <td className="px-4 py-3">
                  Tray app built with Tauri and Rust
                </td>
                <td className="px-4 py-3">
                  Native Mac app, actively maintained (v3.7.x line in 2026)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Platform: why this page exists</h2>
        <p>
          Eternal Storms builds Yoink only for Apple platforms. It needs macOS
          10.13 or newer on the desktop, and the iPhone and iPad app is a
          separate purchase. There is no Windows build, so Windows users who
          search for it are asking what the Yoink of Windows is. Holdem aims to
          be that answer. It does not copy Yoink&apos;s Mac-only extras. It
          gives you the same basic interaction, a temporary shelf that frees
          your mouse hand while you go to the destination. Mac users comparing
          shelves should look at Yoink vs Dropover instead. Windows users should
          compare Holdem against <Link href="/vs/dropshelf">Dropshelf</Link> and{' '}
          <Link href="/vs/droppoint">DropPoint</Link>.
        </p>

        <h2>Pricing: {STORE_PRICE} vs $8.99 once</h2>
        <p>
          Yoink uses the friendliest kind of commercial pricing. You pay $8.99
          once (US Mac App Store price; also sold direct and in Setapp), get
          free updates, and can try it first with the free trial from the
          developer&apos;s site. There is no subscription and no per-feature
          unlock. Holdem works the same way on Windows. It is a one-time
          purchase on the Microsoft Store ({STORE_PRICE} in the US) with a{' '}
          {STORE_TRIAL} and no subscription. A free, open-source version without
          edge peek is also available. Neither app has a wait timer, unlike the
          freemium shelves on Windows and Mac. See{' '}
          <Link href="/pricing">pricing</Link> for details.
        </p>

        <h2>Shelf behavior: edge vs cursor</h2>
        <p>
          Yoink&apos;s strength is where the shelf can live. It can sit at the
          screen edge and slide in as you drag, or pop up beside your cursor.
          You can resize it, park it in one of six positions, and tell it to
          ignore apps where you never need it. Its keyboard shortcut also works
          as a memory. Long-press it to recall files you already moved out, or
          double-press it to stash your clipboard. Holdem now covers both
          styles. Edge peek brings the shelf in, half hidden, from the screen
          edge nearest the pointer as soon as you start dragging. Drag onto it
          to bring it out, or drag elsewhere and it slides away. You can also
          shake the mouse or press Win+Shift+H to open the shelf at the pointer.
          Holdem keeps several shelves as tabs, and Ctrl+Shift+T reopens a shelf
          you closed in the last 7 days.
        </p>

        <h2>Where Yoink is honestly ahead</h2>
        <p>
          A decade-plus head start shows. Yoink understands Finder semantics
          (Option to copy, Command to move), stacks multiple drops
          automatically, previews anything with QuickLook, keeps a searchable
          clipboard history with pinned items, and moves content across your
          Apple devices with Handoff. It plugs into Services, Quick Actions and
          Automator. Holdem does not try to match the Apple-specific parts. It
          is a Windows shelf that keeps your files on your computer. It takes
          links, text snippets, web images, Outlook emails and attachments, and
          files from ZIP folders, 7-Zip and WinRAR, and it keeps several named
          shelves. It has no clipboard history or Handoff. If your computer is a
          Mac, buy Yoink. If it runs Windows, Holdem gives you the shelf habit
          for a one-time price.
        </p>

        <h2>Switching from Yoink to Holdem</h2>
        <ol>
          <li>Install Holdem from the Microsoft Store with the badge below.</li>
          <li>
            Start dragging a file. The shelf peeks in from the nearest screen
            edge. You can also shake the mouse or press Win+Shift+H to open it
            at the pointer.
          </li>
          <li>
            Drop the file on the shelf, release the mouse, and switch folders,
            apps and desktops freely.
          </li>
          <li>
            Drag items out into place, one at a time or as a whole selection.
          </li>
        </ol>

        <GetHoldem className="not-prose mt-6" />

        <h2>FAQ: Yoink on Windows</h2>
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
              href="https://eternalstorms.at/yoink/mac/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Yoink for Mac homepage
            </a>
            : $8.99 pricing, trial, triggers, clipboard history, Handoff
          </li>
          <li>
            <a
              href="https://blog.eternalstorms.at/2026/08/03/yoink-v3-7-6-improves-compatibility-with-browsers/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Eternal Storms blog (v3.7.6)
            </a>
            : one-time pricing, 28-day trial, macOS 10.13+ requirement
          </li>
          <li>
            <a
              href="https://setapp.com/apps/yoink"
              target="_blank"
              rel="noopener noreferrer"
            >
              Yoink on Setapp
            </a>
            : stacks, shortcuts, Handoff feature rundown
          </li>
        </ul>

        <hr />
        <p className="text-ink-subtle text-sm">
          Also: <Link href="/vs/dropover">Holdem vs Dropover</Link> •{' '}
          <Link href="/vs/dropshelf">Holdem vs Dropshelf</Link> •{' '}
          <Link href="/vs/droppoint">Holdem vs DropPoint</Link> •{' '}
          <Link href="/">Go to homepage →</Link>
        </p>
      </article>
    </main>
  )
}
