import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../../components/seo-article'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = seoMetadata({
  path: '/vs/dropit',
  title: 'Holdem vs DropIt: a file shelf or a file sorter',
  description:
    'DropIt sorts files into folders by rules you write. Holdem holds files while you move between windows. See which one fits the way you move files on Windows.',
  keywords: [
    'Holdem vs DropIt',
    'DropIt alternative',
    'DropIt alternative Windows 11',
    'file sorter vs file shelf',
    'drag and drop shelf Windows',
  ],
})

const faqs = [
  {
    q: 'Is Holdem a DropIt alternative?',
    a: 'Only if you used DropIt as a place to drop files by hand. Holdem has no rules and does not sort files. It holds what you drop until you drag it out, and you choose the target each time. For sorting by rule, stay with DropIt or look at File Juggler.',
  },
  {
    q: 'What is the difference between DropIt and Holdem?',
    a: 'DropIt decides where a file goes from rules you wrote earlier. Holdem lets you decide each time. You drop files on its shelf, switch to a folder, an email or a chat, and drag them out there.',
  },
  {
    q: 'Is DropIt still updated?',
    a: "DropIt's website lists version 8.5.1, from 2018, as the latest release. That was the case when we checked on December 29, 2026.",
  },
  {
    q: 'Can I use DropIt and Holdem together?',
    a: 'Yes. They do different jobs. DropIt can keep the Downloads folder sorted while Holdem carries files into emails, chats and upload pages.',
  },
  {
    q: 'What does each one cost?',
    a: `DropIt is free and open source. Holdem's Microsoft Store version is a one-time purchase of ${STORE_PRICE} in the US, with a ${STORE_TRIAL}. A free, open-source version of Holdem without edge peek is also available.`,
  },
]

const related = [
  { href: '/vs', label: 'All comparisons' },
  {
    href: '/guides/apps-for-moving-files-windows',
    label: 'Apps for moving files on Windows',
  },
  {
    href: '/drag-and-drop-shelf-windows',
    label: 'Drag and drop shelf for Windows',
  },
  { href: '/download', label: 'Download' },
]

const ROWS = [
  [
    'What it is for',
    'Holding files while you move between windows and apps',
    'Sorting files into folders by rules',
  ],
  [
    'Who picks the target',
    'You, each time you drag the files out',
    'A rule you wrote earlier',
  ],
  [
    'How you start',
    'Drag a file. Edge peek, a mouse shake or Win+Shift+H opens the shelf.',
    'Drop files on a floating target image, or let it scan monitored folders on a timer',
  ],
  [
    'What it takes',
    'Files, folders, web images, links, text, email attachments, classic Outlook emails, chat images, files from ZIP, 7-Zip and WinRAR',
    'Files and folders',
  ],
  [
    'What happens to the file',
    'Nothing until you drag it out. A dropped file stays where it is.',
    'The matching rule runs one of 21 actions, such as move, copy, rename, compress or delete',
  ],
  [
    'Rules',
    'None',
    'Match by name, folder, size, date, properties, content or regular expression',
  ],
  [
    'Price',
    'One-time purchase on the Microsoft Store, with a free trial. A free, open-source version is on GitHub.',
    'Free and open source',
  ],
  ['Latest release', 'December 2026', 'Version 8.5.1, 2018'],
]

export default function VsDropItPage() {
  return (
    <SeoArticle
      path="/vs/dropit"
      eyebrow="Compare • Holdem vs DropIt"
      title="Holdem vs DropIt"
      lead="DropIt and Holdem both put a small floating target on your screen, and both take files you drop on them. They do different jobs. DropIt sorts files into folders by rules you write. Holdem holds files while you move between windows."
      faqs={faqs}
      related={related}
      updated="2026-12-29"
    >
      <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
        If the same kinds of files always go to the same folders, pick DropIt.
        If the target changes every time, such as an email, a chat, an upload
        page or a folder you choose on the spot, pick Holdem. Many people can
        use both.
      </div>

      <h2>Holdem vs DropIt: side by side</h2>
      <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-1 text-ink-subtle">
            <tr>
              <th className="px-4 py-3 font-medium">Feature</th>
              <th className="px-4 py-3 font-medium">Holdem</th>
              <th className="px-4 py-3 font-medium">DropIt</th>
            </tr>
          </thead>
          <tbody className="divide-hairline divide-y">
            {ROWS.map(([feature, holdem, dropit]) => (
              <tr key={feature}>
                <td className="px-4 py-3 font-medium">{feature}</td>
                <td className="text-ink-muted px-4 py-3">{holdem}</td>
                <td className="text-ink-muted px-4 py-3">{dropit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>What DropIt does</h2>
      <p>
        DropIt describes itself as a tool to &quot;automate managing &amp;
        sorting files and folders&quot;. You write rules, which it calls
        associations. Each rule matches files by name, folder, size, date,
        properties, content or a regular expression, and runs one of 21 actions
        on them. Move, copy, rename, compress, extract and delete are among
        those actions. You drop files on its floating target image, or you let
        it scan folders on a timer.
      </p>
      <p>
        Once the rules are written, the Downloads folder sorts itself. The cost
        is the setup. You have to know in advance where each kind of file goes.
      </p>

      <h2>What Holdem does</h2>
      <p>
        Holdem has no rules. It is a shelf that holds what you drop on it. You
        drop files, let go of the mouse, switch to the target, then drag them
        out. The target can be a folder, an email, a chat, a browser tab or a
        design app, and it can be different every time.
      </p>
      <p>
        The shelf also takes images and links from a browser, text, email
        attachments and emails from classic Outlook. You can keep several
        shelves, one per task, and collect files from many folders before
        dragging them all out at once. See the{' '}
        <Link href="/drag-and-drop-shelf-windows">shelf overview</Link> for the
        full list.
      </p>

      <h2>Which one to pick</h2>
      <ul>
        <li>
          <strong>Invoices always go to one folder.</strong> Pick DropIt, or
          File Juggler, a paid file organizer that also works by rules.
        </li>
        <li>
          <strong>Files go into emails, chats and upload pages all day.</strong>{' '}
          Pick Holdem.
        </li>
        <li>
          <strong>You gather files from many folders for one job.</strong> Pick
          Holdem.
        </li>
        <li>
          <strong>You do both.</strong> Use both. They don&apos;t overlap.
        </li>
      </ul>

      <h2>Sources</h2>
      <ul>
        <li>
          <a
            href="http://www.dropitproject.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            DropIt&apos;s website
          </a>{' '}
          (checked December 29, 2026)
        </li>
        <li>
          <a
            href="https://www.filejuggler.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            File Juggler&apos;s website
          </a>{' '}
          (checked December 29, 2026)
        </li>
      </ul>
    </SeoArticle>
  )
}
