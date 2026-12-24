import type { Metadata } from 'next'
import { SeoArticle, seoMetadata } from '../../components/seo-article'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = seoMetadata({
  path: '/vs/tokri',
  title: 'Holdem vs Tokri: Tokri alternative for Windows',
  description:
    'Holdem vs Tokri, two drag and drop shelves for Windows. Tokri is free, open source and cross-platform. Holdem adds edge peek, a hotkey, several shelves, Outlook drops and 25 languages.',
  keywords: [
    'Holdem vs Tokri',
    'Tokri alternative',
    'Tokri alternative Windows',
    'desktop basket Windows',
    'drag and drop basket',
  ],
})

const faqs = [
  {
    q: 'What is Tokri?',
    a: 'Tokri is a free, open-source (MIT) desktop basket for Windows, macOS and Linux, built with Qt and C++. You shake the mouse while dragging to open the basket, drop text, links, images or files in it, and drag them out later.',
  },
  {
    q: 'Does Tokri have a hotkey?',
    a: 'Its README does not list a built-in hotkey. It suggests setting a global shortcut through your operating system or a shortcut manager. Holdem opens at the pointer with Win+Shift+H, and you can change the hotkey in Settings.',
  },
  {
    q: 'Where does Tokri win?',
    a: 'Price, platforms and moving files. Tokri is free and open source, and it runs on Windows, macOS and Linux. Dragging an item out of Tokri moves it, and holding Ctrl copies it instead.',
  },
  {
    q: 'How much does Holdem cost?',
    a: `Holdem is a one-time purchase on the Microsoft Store (${STORE_PRICE} in the US), with a ${STORE_TRIAL}. A free, open-source version without edge peek is also available.`,
  },
]

const related = [
  {
    href: '/drag-and-drop-shelf-windows',
    label: 'Drag and drop shelf for Windows',
  },
  { href: '/vs/dropshelf', label: 'Holdem vs Dropshelf' },
  { href: '/vs/droppoint', label: 'Holdem vs DropPoint' },
  { href: '/vs', label: 'All comparisons' },
  { href: '/guides', label: 'Guides' },
]

const ROWS: [string, string, string][] = [
  [
    'Price',
    `${STORE_PRICE} one-time on the Microsoft Store, with a ${STORE_TRIAL}. A free, open-source version without edge peek is also available.`,
    'Free, open source (MIT)',
  ],
  [
    'Platforms',
    'Windows 10 (1809 or later) and 11, 64-bit',
    'Windows, macOS, Linux',
  ],
  [
    'Opening the shelf',
    'Edge peek when a file drag starts, shake while dragging, Win+Shift+H, tray menu',
    'Shake while dragging. No built-in hotkey listed.',
  ],
  [
    'What it takes',
    'Files, folders, web images, links, text, email attachments, classic Outlook emails, chat images, files from ZIP, 7-Zip and WinRAR, Ctrl+V',
    'Text, URLs, images and files',
  ],
  [
    'Several shelves',
    'Yes, as tabs. Reopen a closed shelf with Ctrl+Shift+T for 7 days.',
    'Not listed in its README',
  ],
  [
    'Dragging out',
    'Drag one item or a whole selection into any app',
    'Moves items; hold Ctrl to copy',
  ],
  [
    'Item actions',
    'Space preview, copy as files, copy paths, copy to a folder, ZIP, pin, undo, F2 rename, image resize and convert',
    'Not listed in its README',
  ],
  [
    'Shake suppression',
    'Off by default in drawing, 3D and CAD apps; turn it off for any app. Edge peek stays away in full-screen apps.',
    'Not listed in its README',
  ],
  ['Languages', '25', 'English only (per AlternativeTo)'],
  [
    'Where to get it',
    'Microsoft Store',
    'GitHub releases (installer, portable ZIP, DMG, Flatpak)',
  ],
]

export default function VsTokriPage() {
  return (
    <SeoArticle
      path="/vs/tokri"
      eyebrow="Compare • Holdem vs Tokri"
      title="Holdem vs Tokri"
      lead="Tokri is a free, open-source desktop basket that runs on Windows, macOS and Linux. AlternativeTo lists it as a top Windows alternative to Dropover. Holdem is a drag and drop shelf built only for Windows, with more ways to open it and more it can take."
      faqs={faqs}
      related={related}
    >
      <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
        If you want a free tool that also runs on macOS and Linux, Tokri is a
        good pick. If you work on Windows and want the shelf to appear when you
        start a drag, a hotkey, several named shelves, Outlook drops and 25
        languages, pick Holdem.
      </div>

      <h2>Holdem vs Tokri: side by side</h2>
      <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-1 text-ink-subtle">
            <tr>
              <th className="px-4 py-3 font-medium">Feature</th>
              <th className="px-4 py-3 font-medium">Holdem</th>
              <th className="px-4 py-3 font-medium">Tokri</th>
            </tr>
          </thead>
          <tbody className="divide-hairline divide-y">
            {ROWS.map(([feature, holdem, tokri]) => (
              <tr key={feature}>
                <td className="px-4 py-3 font-medium">{feature}</td>
                <td className="text-ink-muted px-4 py-3">{holdem}</td>
                <td className="text-ink-muted px-4 py-3">{tokri}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Opening the shelf</h2>
      <p>
        Both apps open when you shake the mouse during a drag. Holdem has three
        more ways in. Edge peek brings the shelf in, half hidden, from the
        screen edge nearest the pointer as soon as you start dragging a file.
        Drag onto it to bring it out and drop. Win+Shift+H opens the shelf at
        the pointer without a drag, and the tray menu can add your clipboard to
        the shelf.
      </p>
      <p>
        Tokri&apos;s README suggests setting a global shortcut through your
        operating system if you want one. It doesn&apos;t list a way to turn off
        shaking in specific apps. Holdem turns shaking off by default in
        drawing, 3D and CAD apps, and you can turn it off in any other app.
      </p>

      <h2>What each one holds</h2>
      <p>
        Tokri takes text, URLs, images and files. Holdem takes those too, and
        more. Emails dragged out of classic Outlook are saved as .msg files.
        Files dragged out of 7-Zip or WinRAR stay on the shelf, because Holdem
        keeps its own copy. A link straight to an image is downloaded as the
        image. When a drop can&apos;t be added, Holdem tells you why.
      </p>

      <h2>Organizing</h2>
      <p>
        Holdem keeps several shelves as tabs in its item list. Switch with
        Ctrl+Tab, move items between shelves, and reopen a closed shelf with
        Ctrl+Shift+T for up to 7 days. Items stay on the shelf across restarts.
        The item list has list and grid views, Space preview, and actions to
        copy, zip, pin, rename, resize and convert. Tokri&apos;s README
        describes a single basket.
      </p>

      <h2>Where Tokri wins</h2>
      <p>
        Tokri is free and its source is open under the MIT license. It runs on
        macOS and Linux as well as Windows, so you can use the same tool on
        every computer. Dragging an item out of Tokri moves it, which saves a
        step when you are tidying folders. Hold Ctrl to copy instead.
      </p>

      <h2>Sources</h2>
      <ul>
        <li>
          <a
            href="https://github.com/jarusll/tokri"
            target="_blank"
            rel="noopener noreferrer"
          >
            Tokri on GitHub
          </a>{' '}
          (README, checked December 2026)
        </li>
        <li>
          <a
            href="https://alternativeto.net/software/dropover/?platform=windows"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dropover alternatives for Windows on AlternativeTo
          </a>{' '}
          (checked December 2026)
        </li>
        <li>
          <a
            href="https://alternativeto.net/software/tokri/about/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Tokri on AlternativeTo
          </a>{' '}
          (checked December 2026)
        </li>
      </ul>
    </SeoArticle>
  )
}
