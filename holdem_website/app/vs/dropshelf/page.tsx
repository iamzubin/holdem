import type { Metadata } from 'next'
import Link from 'next/link'
import { GetHoldem } from '../../components/get-holdem'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Holdem vs Dropshelf: Dropshelf Alternative for Windows',
  description:
    'Holdem vs Dropshelf, two drag-and-drop shelves for Windows. Holdem has no wait timer and is a one-time purchase on the Microsoft Store. Compare features, price and design.',
  keywords: [
    'Holdem vs Dropshelf',
    'Dropshelf alternative',
    'Dropshelf alternative Windows',
    'Dropshelf Windows',
    'Dropshelf Pro vs Holdem',
  ],
  alternates: {
    canonical: 'https://holdem.iamzub.in/vs/dropshelf',
  },
  openGraph: {
    title: 'Holdem vs Dropshelf: Dropshelf Alternative for Windows',
    description:
      'A shelf for Windows with no 3-second wait. Full Holdem vs Dropshelf comparison.',
    url: 'https://holdem.iamzub.in/vs/dropshelf',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Holdem vs Dropshelf comparison, a file shelf for Windows',
      },
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@iamzub_in',
    creator: '@iamzub_in',
    title: 'Holdem vs Dropshelf: Dropshelf Alternative for Windows',
    description: 'A shelf for Windows with no 3-second wait.',
    images: ['/og.png'],
  },
}

const faqs = [
  {
    q: 'What is the Dropshelf 3-second wait?',
    a: 'Per its Microsoft Store listing, the free version of Dropshelf makes you wait 3 seconds before you can add more items to a shelf. Dropshelf Pro, a one-time in-app purchase, removes the wait and unlocks Pro features. Holdem has no wait timer.',
  },
  {
    q: "How does Holdem's price compare to Dropshelf's?",
    a: `Dropshelf is free with a 3-second wait, and Dropshelf Pro is a one-time in-app purchase (see its Store listing for the current price). Holdem is a one-time purchase on the Microsoft Store (${STORE_PRICE} in the US) with a ${STORE_TRIAL} and no wait timer. A free, open-source version without edge peek is also available.`,
  },
  {
    q: 'What can Dropshelf do that Holdem cannot?',
    a: 'Less than before. Both take files, folders, links, text snippets and web images, and both keep several shelves. Dropshelf Pro lets you name and color shelves and can open a shelf when a new file lands in a watched folder. Dropshelf also shows favicons for web links. Holdem has no wait timer, and it has named shelves as tabs, edge peek, 25 languages, and drops of emails and attachments from classic Outlook.',
  },
  {
    q: 'How do the triggers compare?',
    a: 'Both open with a mouse shake. Dropshelf also offers Win+Shift+Z for a new shelf and Win+Shift+X to create one from the clipboard, with adjustable shake sensitivity and per-app exclusions. Holdem opens at the pointer when you shake or press Win+Shift+H, and its tray menu can add the clipboard to the shelf. Shaking is off by default in drawing, 3D and CAD apps, and you can turn it off for any app. Edge peek brings the shelf in from the nearest screen edge as soon as you start dragging.',
  },
  {
    q: 'Which looks more native on Windows 11?',
    a: 'Dropshelf is built with WinUI 3 and Fluent acrylic materials, so it looks like a first-party Windows 11 app. Holdem has a light, dark or system theme and a translucent Mica backdrop on Windows 11. Taste differs, so compare screenshots.',
  },
  {
    q: 'Should I pay for Dropshelf Pro or Holdem?',
    a: 'Both are one-time purchases. If you want colored shelves and the WinUI 3 look, check the Pro price on the Dropshelf Store listing. If you want edge peek, Outlook drops, 25 languages and no wait timer, Holdem is a one-time purchase on the Microsoft Store.',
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

export default function VsDropshelfPage() {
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
          Compare • Holdem vs Dropshelf
        </p>
        <h1 className="!mb-3 text-3xl font-bold md:text-4xl">
          Holdem vs Dropshelf: Dropshelf Alternative for Windows
        </h1>
        <p className="lead text-ink-muted">
          Dropshelf is a polished shelf built for Windows. It is a WinUI 3 app
          with saved shelves, list and grid views, and URL support. The catch is
          its business model. The free tier makes you wait 3 seconds every time
          you add items, and shelf names and colors are Pro features. Holdem is
          a one-time purchase on the Microsoft Store with no wait timer.
        </p>

        <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
          <strong>Verdict:</strong> If you want colored shelves and the WinUI 3
          look, price-check Dropshelf Pro (a one-time purchase). If you want to
          drop files without waiting, with edge peek, Outlook drops and several
          named shelves, Holdem is a one-time purchase on the Microsoft Store.
        </div>

        <h2>Holdem vs Dropshelf: side-by-side</h2>
        <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-1 text-ink-subtle">
              <tr>
                <th className="px-4 py-3 font-medium">Feature</th>
                <th className="px-4 py-3 font-medium">Holdem</th>
                <th className="px-4 py-3 font-medium">Dropshelf</th>
              </tr>
            </thead>
            <tbody className="divide-hairline divide-y">
              <tr>
                <td className="px-4 py-3 font-medium">Pricing</td>
                <td className="px-4 py-3">
                  {STORE_PRICE} one-time on the Microsoft Store, with a{' '}
                  {STORE_TRIAL}. A free, open-source version without edge peek
                  is also available.
                </td>
                <td className="px-4 py-3">
                  Free with 3-second wait; Pro is a one-time in-app purchase
                  (see Store listing for current price)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Wait timers</td>
                <td className="px-4 py-3">None</td>
                <td className="px-4 py-3">
                  3-second forced wait on the free tier before adding more items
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
                  Mouse shake (adjustable sensitivity) or Win+Shift+Z;
                  Win+Shift+X creates a shelf from the clipboard
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Edge peek</td>
                <td className="px-4 py-3">
                  When you start dragging a file, the shelf leans in, half
                  hidden, from the screen edge nearest the pointer. On by
                  default.
                </td>
                <td className="px-4 py-3">Not listed in the sources below</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">What it takes</td>
                <td className="px-4 py-3">
                  Files, folders, links (as internet shortcuts), text snippets,
                  web images, chat images, emails and attachments from classic
                  Outlook, files from ZIP folders, 7-Zip and WinRAR
                </td>
                <td className="px-4 py-3">
                  Files, folders, documents, images, videos, multimedia, URLs,
                  web images, text snippets
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Several named shelves</td>
                <td className="px-4 py-3">
                  Yes. One shelf per task, shown as tabs. Switch with Ctrl+Tab
                  and move items between them.
                </td>
                <td className="px-4 py-3">
                  Several shelves; custom names and colors are Pro features
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Reopen closed shelves</td>
                <td className="px-4 py-3">
                  Ctrl+Shift+T or a tab&apos;s right-click menu; Holdem keeps a
                  closed shelf for 7 days
                </td>
                <td className="px-4 py-3">
                  Closing a non-empty shelf saves it; reopen timestamped shelves
                  from the tray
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
                <td className="px-4 py-3">Per-app exclusions</td>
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
                  Yes, free with a Pro in-app purchase
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Shelf views</td>
                <td className="px-4 py-3">
                  Item list in list or grid view; Space preview with arrow keys
                </td>
                <td className="px-4 py-3">
                  List or grid layout; movable; Ctrl-drag copies (leaves
                  originals); web-link favicon previews
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Design</td>
                <td className="px-4 py-3">
                  Light, dark or system theme; Mica backdrop on Windows 11
                </td>
                <td className="px-4 py-3">
                  Native Windows 11 look with WinUI 3, Fluent acrylic and a
                  monochrome tray icon option
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">
                  Large and failed drops
                </td>
                <td className="px-4 py-3">
                  Holdem tells you why, for example the item is too large or the
                  disk is full
                </td>
                <td className="px-4 py-3">
                  Reworked file handling for 100+ item drops without hanging
                  (per release notes)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>The 3-second wait</h2>
        <p>
          Dropshelf&apos;s core interaction is good. You drag files, shake, drop
          them on the shelf beside your cursor, go about your work, and drag
          them out. The free version includes all of that, with one catch
          spelled out on its Store page. You wait 3 seconds before you can add
          more items to a shelf. Once a day, you will barely notice. Fifty times
          a day, the delay gets in the way, and that is when Dropshelf asks you
          to pay. Holdem makes a different deal. You pay once on the Microsoft
          Store, and there is never a wait.
        </p>

        <h2>Where Dropshelf is honestly ahead</h2>
        <p>
          Dropshelf has been refining its shelf for a while. It accepts URLs,
          text snippets and multimedia, as Holdem now does too. You can view its
          shelves as lists or grids and move them anywhere. When you close a
          shelf with items inside, Dropshelf saves it, and you can reopen it
          from the tray with a timestamp, a custom name and a color (names and
          colors are Pro). It handles 100+ file drops without hanging, shows
          favicons for web links, and lets you Ctrl-drag to copy instead of
          move. Its WinUI 3 interface with Fluent acrylic looks at home on
          Windows 11. Settings cover shake sensitivity, excluded apps, shelf
          placement, auto-close and a monochrome tray icon. If you want colored
          shelves, Dropshelf is the one to pick.
        </p>

        <h2>Where Holdem wins</h2>
        <p>
          Holdem has no wait timer. Edge peek brings the shelf in from the
          nearest screen edge as soon as you start dragging, so you don&apos;t
          have to shake at all. It takes emails and attachments from classic
          Outlook, and files dragged out of ZIP folders, 7-Zip and WinRAR. You
          can keep several named shelves as tabs, switch with Ctrl+Tab, and
          reopen a closed shelf with Ctrl+Shift+T for up to 7 days. You can copy
          items to a folder, compress them into a ZIP file, and resize images or
          convert them to PNG or JPEG without changing the original. When a drop
          can&apos;t be added, Holdem tells you why. Holdem is available in 25
          languages, needs no account, and your files never leave your computer.
        </p>

        <h2>Switching from Dropshelf to Holdem</h2>
        <ol>
          <li>Install Holdem from the Microsoft Store with the badge below.</li>
          <li>
            Start dragging a file. The shelf peeks in from the nearest screen
            edge. You can also shake the mouse or press Win+Shift+H to open it
            at the pointer. There is no wait.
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

        <h2>FAQ: Holdem vs Dropshelf</h2>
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
              href="https://apps.microsoft.com/detail/9mzpc6p14l7n"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dropshelf on the Microsoft Store
            </a>
            : free tier 3-second wait, Pro in-app purchase, WinUI 3, content
            support
          </li>
          <li>
            <a
              href="https://github.com/williamckha/dropshelf-repo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dropshelf issue repo &amp; releases
            </a>
            : Windows App SDK and WinUI 3, performance rework, shelf features
          </li>
          <li>
            <a
              href="https://www.makeuseof.com/tiny-windows-app-makes-moving-files-between-apps-easier/"
              target="_blank"
              rel="noopener noreferrer"
            >
              MakeUseOf hands-on
            </a>
            : Win+Shift+Z, saved shelves, Pro name and color, clipboard shortcut
          </li>
          <li>
            <a
              href="https://techpp.com/2025/04/08/dropshelf-drag-and-drop-on-windows/"
              target="_blank"
              rel="noopener noreferrer"
            >
              TechPP overview
            </a>
            : shelf behavior, free-tier wait, Pro features
          </li>
        </ul>

        <hr />
        <p className="text-ink-subtle text-sm">
          Also: <Link href="/vs/dropover">Holdem vs Dropover</Link> •{' '}
          <Link href="/vs/yoink">Holdem vs Yoink</Link> •{' '}
          <Link href="/vs/droppoint">Holdem vs DropPoint</Link> •{' '}
          <Link href="/">Go to homepage →</Link>
        </p>
      </article>
    </main>
  )
}
