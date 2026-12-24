import type { Metadata } from 'next'
import Link from 'next/link'
import { GetHoldem } from '../../components/get-holdem'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Holdem vs Dropover: Dropover Alternative for Windows',
  description:
    'Dropover is Mac-only. Holdem is a drag-and-drop shelf for Windows, a one-time purchase on the Microsoft Store. Compare how each opens, what it takes, shelves, price and platform.',
  keywords: [
    'Holdem vs Dropover',
    'Dropover Windows alternative',
    'Dropover alternative',
    'Dropover for Windows',
    'file shelf Windows',
  ],
  alternates: {
    canonical: 'https://holdem.iamzub.in/vs/dropover',
  },
  openGraph: {
    title: 'Holdem vs Dropover: Dropover Alternative for Windows',
    description:
      'Dropover is Mac-only. Holdem gives you the same shelf workflow on Windows, from the Microsoft Store.',
    url: 'https://holdem.iamzub.in/vs/dropover',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem vs Dropover comparison, a file shelf for Windows',
      },
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@iamzub_in',
    creator: '@iamzub_in',
    title: 'Holdem vs Dropover: Dropover Alternative for Windows',
    description: 'Dropover is Mac-only. Holdem is the Windows equivalent.',
    images: ['/og.png'],
  },
}

const faqs = [
  {
    q: 'Is there a Dropover for Windows?',
    a: 'No. Per its FAQ, Dropover is available only through the Mac App Store (macOS 13+). Holdem is the closest equivalent built for Windows 10 and 11. It is a one-time purchase on the Microsoft Store.',
  },
  {
    q: "How does Holdem's price compare to Dropover's?",
    a: `Dropover is a free download with a 14-day full trial. After the trial, a 3-second wait applies unless you buy Dropover Pro ($6.99 one-time). Holdem is a one-time purchase on the Microsoft Store (${STORE_PRICE} in the US) with a ${STORE_TRIAL} and no wait timer. A free, open-source version without edge peek is also available.`,
  },
  {
    q: "Does Holdem work like Dropover's shelf?",
    a: 'The core workflow is the same. Shake the pointer while dragging, or press a hotkey, to open a floating shelf. Drop files on it, go where you need to, then drag them out. In Holdem, edge peek also brings the shelf in from the nearest screen edge as soon as you start dragging. Dropover adds Mac-specific extras that Holdem does not copy, such as notch drops, menu-bar access and Instant Actions.',
  },
  {
    q: 'Can I drag browser images into Holdem like Dropover?',
    a: 'Yes. Drag an image from the browser onto the shelf. Holdem also takes links (saved as internet shortcut files), text snippets, emails and attachments from classic Outlook, images from chat apps, and files dragged out of ZIP folders, 7-Zip or WinRAR.',
  },
  {
    q: 'Does Holdem upload files to the cloud like Dropover?',
    a: 'No. Dropover offers one-click uploads to its free anonymous Dropover Cloud plus iCloud Drive, S3, Google Drive, OneDrive, Imgur and Dropbox. Holdem has no cloud uploads and no account, and your files never leave your computer.',
  },
  {
    q: 'Which should I choose?',
    a: 'If you use a Mac, Dropover is the natural choice because it is built around macOS. If you use Windows, Dropover is not an option, and Holdem gives you the same drop-and-go shelf.',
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

export default function VsDropoverPage() {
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
          Compare • Holdem vs Dropover
        </p>
        <h1 className="!mb-3 text-3xl font-bold md:text-4xl">
          Holdem vs Dropover: Dropover Alternative for Windows
        </h1>
        <p className="lead text-ink-muted">
          Dropover made the temporary file shelf popular on the Mac, but there
          is no Windows version. Its FAQ says it is available only through the
          Mac App Store. If you searched &quot;Dropover for Windows&quot;,
          Holdem is the closest match. It has the same shake-to-open shelf and
          is a one-time purchase on the Microsoft Store for Windows 10 and 11.
        </p>

        <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
          <strong>Verdict:</strong> On a Mac, Dropover wins. It is the native
          original and does more. On Windows, Dropover is not an option, and
          Holdem covers the core workflow. You drop files on the shelf, go where
          you need to, and drag them out. Holdem is a one-time purchase on the
          Microsoft Store, and it has no wait timer.
        </div>

        <h2>Holdem vs Dropover: side-by-side</h2>
        <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-1 text-ink-subtle">
              <tr>
                <th className="px-4 py-3 font-medium">Feature</th>
                <th className="px-4 py-3 font-medium">Holdem</th>
                <th className="px-4 py-3 font-medium">Dropover</th>
              </tr>
            </thead>
            <tbody className="divide-hairline divide-y">
              <tr>
                <td className="px-4 py-3 font-medium">Platform</td>
                <td className="px-4 py-3">
                  Windows 10 (version 1809 or later) and 11, 64-bit
                </td>
                <td className="px-4 py-3">
                  macOS 13+ only, Mac App Store exclusive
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
                  Free download; Dropover Pro $6.99 one-time in-app purchase
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Wait timers</td>
                <td className="px-4 py-3">None</td>
                <td className="px-4 py-3">
                  14-day full trial, then a 3-second wait before you can use the
                  shelf
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Opening the shelf</td>
                <td className="px-4 py-3">
                  Mouse shake while dragging or Win+Shift+H, both at the
                  pointer; tray icon menu
                </td>
                <td className="px-4 py-3">
                  Pointer shake, customizable shortcut, menu bar, MacBook notch,
                  Command Bar
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Edge peek</td>
                <td className="px-4 py-3">
                  When you start dragging a file, the shelf leans in, half
                  hidden, from the screen edge nearest the pointer. On by
                  default.
                </td>
                <td className="px-4 py-3">Shelves can dock to screen edges</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">What it takes</td>
                <td className="px-4 py-3">
                  Files, folders, links (as internet shortcuts), text snippets,
                  web images, chat images, emails and attachments from classic
                  Outlook, files from ZIP folders, 7-Zip and WinRAR
                </td>
                <td className="px-4 py-3">
                  Files, folders, documents, images, URLs, text snippets,
                  browser images
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Several named shelves</td>
                <td className="px-4 py-3">
                  Yes. One shelf per task, shown as tabs. Switch with Ctrl+Tab
                  and move items between them.
                </td>
                <td className="px-4 py-3">
                  Pinned shelves with custom titles and color-coding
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
                <td className="px-4 py-3">Not listed in the sources below</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Languages</td>
                <td className="px-4 py-3">25</td>
                <td className="px-4 py-3">Not listed in the sources below</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Microsoft Store</td>
                <td className="px-4 py-3">Yes, one-time purchase</td>
                <td className="px-4 py-3">No. Mac App Store only.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Working with items</td>
                <td className="px-4 py-3">
                  List or grid view, Space preview, copy as files with Ctrl+C,
                  copy to a folder, compress to ZIP, resize and convert images,
                  pin items
                </td>
                <td className="px-4 py-3">
                  Dockable shelves, detail view, rename and reorder on the shelf
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Sharing &amp; cloud</td>
                <td className="px-4 py-3">
                  None. No account, and your files never leave your computer.
                </td>
                <td className="px-4 py-3">
                  One-click uploads to the free anonymous Dropover Cloud plus
                  iCloud Drive, AWS S3, Google Drive, OneDrive, Imgur and
                  Dropbox; macOS Share menu (Mail, Messages, AirDrop)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Automation</td>
                <td className="px-4 py-3">None</td>
                <td className="px-4 py-3">
                  Instant Actions, custom actions &amp; scripts (AppleScript,
                  Automator, UNIX), folder monitoring, screenshot shelves,
                  Shortcuts integration
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">App type</td>
                <td className="px-4 py-3">
                  Tray app built with Tauri and Rust; starts with Windows, which
                  you can turn off
                </td>
                <td className="px-4 py-3">
                  Native Mac app, frequently updated (5.x line)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Platform: the whole argument in one row</h2>
        <p>
          The two apps do not compete on the same computers. Dropover needs
          macOS 13 or later and is sold only through the Mac App Store. Its own
          FAQ confirms there is no other way to get it. Holdem runs on Windows
          10 and 11 (64-bit) and you install it from the Microsoft Store. So the
          advice is simple. Mac users should look at Dropover and Yoink. Windows
          users choosing a shelf are really choosing between Holdem, Dropshelf
          and DropPoint. See our <Link href="/vs">full comparison index</Link>.
        </p>

        <h2>Pricing: {STORE_PRICE} vs $6.99 once</h2>
        <p>
          Dropover follows the classic indie Mac model. The download is free and
          includes a fully working 14-day trial. After the trial you are not
          charged. The app keeps working but adds a 3-second wait before you can
          use the shelf. Removing it costs $6.99 as a one-time in-app purchase
          (per its Mac App Store listing; check the current price before
          buying). That is fair pricing for a mature app, but it still puts a
          wait on the core action. Holdem is a one-time purchase on the
          Microsoft Store ({STORE_PRICE} in the US), with a {STORE_TRIAL}. It
          never adds a wait timer, and there is no subscription. A free,
          open-source version with fewer features is also available. See{' '}
          <Link href="/pricing">pricing</Link> for details.
        </p>

        <h2>Opening the shelf</h2>
        <p>
          Both apps open a shelf when you shake the pointer while dragging.
          Dropover adds more ways in, such as a keyboard shortcut, a menu-bar
          control, dropping onto the MacBook notch, Control Center controls and
          a Command Bar. Its shelves can be pinned, titled, color-coded and
          docked to screen edges, and a detail view lets you preview, rename and
          reorder files. Holdem opens the shelf at the pointer when you shake or
          press Win+Shift+H. Edge peek brings the shelf in from the nearest
          screen edge as soon as you start dragging, so you don&apos;t have to
          shake at all. You can keep several shelves as tabs, one per task, and
          preview items with Space. If you want a shelf that doubles as a
          workspace with scripts and cloud uploads, Dropover does more. If you
          want to park files and move on, Holdem covers that on Windows.
        </p>

        <h2>Content, sharing, and automation</h2>
        <p>
          Dropover takes anything you can drag on macOS, including files,
          folders, images, links and text. It then lets you act on what you
          collected. You can share through AirDrop, Mail or Messages, resize
          images, extract text, zip archives, run Instant Actions and custom
          scripts, watch folders, and upload to seven cloud services, including
          its free anonymous Dropover Cloud. Holdem takes files, folders, links,
          text snippets, web images, Outlook emails and attachments, and files
          from ZIP folders, 7-Zip and WinRAR. It can copy items to a folder,
          compress them into a ZIP file, and resize or convert images without
          changing the original. It has no cloud uploads, share menu or
          scripting, and it needs no account. Pick Holdem to move files between
          windows on Windows. Pick Dropover if you want a workbench on the Mac.
        </p>

        <h2>Switching from Dropover to Holdem</h2>
        <ol>
          <li>Install Holdem from the Microsoft Store with the badge below.</li>
          <li>
            Start dragging a file. The shelf peeks in from the nearest screen
            edge. You can also shake the mouse or press Win+Shift+H to open it
            at the pointer.
          </li>
          <li>
            Drop the file on the shelf, release the mouse, and switch apps and
            desktops freely.
          </li>
          <li>
            Drag items out into place, one at a time or as a whole selection.
          </li>
        </ol>
        <p>
          For hotkeys, settings and the item list, see the{' '}
          <Link href="/docs">docs</Link>.
        </p>

        <GetHoldem className="not-prose mt-6" />

        <h2>FAQ: Dropover on Windows</h2>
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
              href="https://dropoverapp.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dropover homepage
            </a>
            : triggers, content, actions, cloud integrations
          </li>
          <li>
            <a
              href="https://dropoverapp.com/faq"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dropover FAQ
            </a>
            : 14-day trial, 3-second wait, Mac App Store exclusivity
          </li>
          <li>
            <a
              href="https://apps.apple.com/us/app/dropover-easier-drag-drop/id1355679052"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dropover on the Mac App Store
            </a>
            : $6.99 Pro, macOS 13+ requirement
          </li>
        </ul>

        <hr />
        <p className="text-ink-subtle text-sm">
          Also: <Link href="/vs/yoink">Holdem vs Yoink</Link> •{' '}
          <Link href="/vs/dropshelf">Holdem vs Dropshelf</Link> •{' '}
          <Link href="/vs/droppoint">Holdem vs DropPoint</Link> •{' '}
          <Link href="/">Go to homepage →</Link>
        </p>
      </article>
    </main>
  )
}
