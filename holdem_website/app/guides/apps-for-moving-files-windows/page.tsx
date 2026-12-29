import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../../components/seo-article'
import { STORE_PRICE, STORE_TRIAL, WEBSITE_URL } from '@/lib/constants'

const PATH = '/guides/apps-for-moving-files-windows'

export const metadata: Metadata = seoMetadata({
  path: PATH,
  title: 'Apps for moving files on Windows: which one for which job',
  description:
    'The apps that help you move files on Windows 10 and 11, sorted by job: File Explorer shortcuts, dual-pane file managers, copy tools, rule-based sorters, search, and a drag and drop shelf.',
  keywords: [
    'best app for moving files Windows',
    'move files faster Windows 11',
    'file management apps Windows',
    'File Explorer alternatives',
    'dual pane file manager Windows',
    'TeraCopy alternative',
    'drag and drop shelf Windows',
  ],
})

// Facts about other apps come from their own websites, checked on the
// `updated` date below. Recheck them when you change that date.
const APPS = [
  { name: 'Files', url: 'https://files.community/' },
  { name: 'OneCommander', url: 'https://onecommander.com/' },
  { name: 'Directory Opus', url: 'https://www.gpsoft.com.au/' },
  { name: 'Total Commander', url: 'https://www.ghisler.com/' },
  { name: 'TeraCopy', url: 'https://www.codesector.com/teracopy' },
  { name: 'DropIt', url: 'http://www.dropitproject.com/' },
  { name: 'File Juggler', url: 'https://www.filejuggler.com/' },
  { name: 'Everything', url: 'https://www.voidtools.com/' },
  { name: 'Holdem', url: WEBSITE_URL },
]

const listSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Apps for moving files on Windows',
  itemListElement: APPS.map((a, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: a.name,
    url: a.url,
  })),
}

const ROWS = [
  [
    'Move files between two folders you can see at once',
    'File Explorer, or a dual-pane file manager',
    'Files, OneCommander, Directory Opus, Total Commander',
  ],
  [
    'Copy or move large folders, or copy over a connection that drops',
    'Copy tool',
    'TeraCopy, Robocopy',
  ],
  [
    'Put the same kinds of files in the same folders every day',
    'Rule-based sorter',
    'DropIt, File Juggler',
  ],
  [
    "Find a file when you don't know which folder it is in",
    'Search tool',
    'Everything',
  ],
  [
    'Take files into another app, or collect them from several folders first',
    'Drag and drop shelf',
    'Holdem',
  ],
]

const faqs = [
  {
    q: 'What is the best app for moving files on Windows?',
    a: 'It depends on the kind of move. For two folders side by side, use a dual-pane file manager such as Files, OneCommander, Directory Opus or Total Commander. For large transfers or a connection that drops, use TeraCopy or Robocopy. For sorting files by rule, use DropIt or File Juggler. For taking files into an email, a chat or an upload page, or collecting them from several folders, use a drag and drop shelf such as Holdem.',
  },
  {
    q: 'Is there a faster way to move files than File Explorer?',
    a: 'Yes, in two cases. A dual-pane file manager shows the source and the target in one window, so you never arrange two windows. A drag and drop shelf holds the files while you switch windows, so the target can be another app, another virtual desktop or a folder you have not opened yet.',
  },
  {
    q: 'Is Holdem a file manager?',
    a: 'No. Holdem is a drag and drop shelf. It holds files while you move between windows, and it works next to File Explorer or any file manager, including Files, OneCommander, Directory Opus and Total Commander.',
  },
  {
    q: 'Which of these apps are free?',
    a: `DropIt is free and open source. Files is open source. OneCommander is free for home use. TeraCopy has a free version. Everything is a free download. Robocopy comes with Windows. Holdem has a free, open-source version without edge peek, and its Microsoft Store version is a one-time purchase of ${STORE_PRICE} in the US with a ${STORE_TRIAL}. Directory Opus is paid and has a 30-day free trial.`,
  },
  {
    q: 'How do I move a file into an email or chat without arranging windows?',
    a: 'Drop the file on a shelf, let go of the mouse, switch to the email or chat, then drag the file off the shelf. With Holdem you open the shelf by shaking the mouse while dragging or by pressing Win+Shift+H. In the Microsoft Store version the shelf also peeks in from the screen edge when you start dragging.',
  },
  {
    q: 'Can I use these apps together?',
    a: 'Yes. They do different jobs. A common setup is a file manager for browsing, Everything for finding files, TeraCopy for large transfers, a sorter for the Downloads folder, and a shelf for files that go into another app.',
  },
]

const related = [
  {
    href: '/guides/move-files-between-windows',
    label: 'Move files between windows',
  },
  {
    href: '/guides/collect-files-from-several-folders',
    label: 'Collect files from several folders',
  },
  {
    href: '/drag-and-drop-shelf-windows',
    label: 'Drag and drop shelf for Windows',
  },
  { href: '/vs', label: 'Compare shelf apps' },
  { href: '/download', label: 'Download' },
]

function Site({ name }: { name: string }) {
  const app = APPS.find((a) => a.name === name)
  if (!app) return <>{name}</>
  return (
    <a href={app.url} target="_blank" rel="noopener noreferrer">
      {name}
    </a>
  )
}

export default function AppsForMovingFilesGuide() {
  return (
    <SeoArticle
      path={PATH}
      eyebrow="Guide"
      title="Apps for moving files on Windows: which one for which job"
      lead="No single app is best at moving files on Windows. The right one depends on the move: between two folders, across a slow network, into the same folders every day, or into another app. This page sorts the tools by job."
      faqs={faqs}
      related={related}
      updated="2026-12-29"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />

      <div className="not-prose border-hairline bg-surface-1 rounded-xl border p-4 text-sm">
        Holdem is our app, so it is in this list. The facts about the other apps
        come from their own websites, checked on December 29, 2026. Links to
        each site are at the end.
      </div>

      <h2>Pick by the kind of move</h2>
      <div className="not-prose border-hairline overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-1 text-ink-subtle">
            <tr>
              <th className="px-4 py-3 font-medium">What you do</th>
              <th className="px-4 py-3 font-medium">Kind of tool</th>
              <th className="px-4 py-3 font-medium">Apps</th>
            </tr>
          </thead>
          <tbody className="divide-hairline divide-y">
            {ROWS.map(([job, kind, apps]) => (
              <tr key={job}>
                <td className="px-4 py-3 font-medium">{job}</td>
                <td className="text-ink-muted px-4 py-3">{kind}</td>
                <td className="text-ink-muted px-4 py-3">{apps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>What Windows does without another app</h2>
      <p>File Explorer covers more than most people use. Try these first.</p>
      <ul>
        <li>
          <strong>Cut and paste.</strong> Ctrl+X then Ctrl+V moves the selected
          files. Ctrl+C then Ctrl+V copies them.
        </li>
        <li>
          <strong>Shift and Ctrl while dragging.</strong> A drag to a folder on
          the same drive moves the files, and a drag to another drive copies
          them. Hold Shift to move, or Ctrl to copy.
        </li>
        <li>
          <strong>Drag with the right mouse button.</strong> When you let go,
          Windows shows a menu with &quot;Copy here&quot; and &quot;Move
          here&quot;.
        </li>
        <li>
          <strong>Snap two windows.</strong> Win+Left and Win+Right put two File
          Explorer windows side by side.
        </li>
        <li>
          <strong>Tabs.</strong> File Explorer in Windows 11 has tabs, so
          several folders fit in one window.
        </li>
      </ul>

      <h2>Dual-pane file managers</h2>
      <p>
        A dual-pane file manager shows two folders in one window, with the
        source on one side and the target on the other. Choose one when most of
        your moves go from folder to folder.
      </p>
      <ul>
        <li>
          <strong>
            <Site name="Files" />.
          </strong>{' '}
          An open-source file manager with tabs, tags and a dual pane. Its site
          says you can &quot;open two folders next to each other in one window,
          then drag files from one to the other&quot;. It recommends installing
          from the Microsoft Store.
        </li>
        <li>
          <strong>
            <Site name="OneCommander" />.
          </strong>{' '}
          A dual-pane file manager with tabs and a column view, for Windows 10
          and 11. It is free for home use. Commercial use needs a Pro license,
          which the site lists at $30.
        </li>
        <li>
          <strong>
            <Site name="Directory Opus" />.
          </strong>{' '}
          A paid replacement for File Explorer with dual panes, tabs, batch
          renaming and a scripting interface. It has a 30-day free trial.
        </li>
        <li>
          <strong>
            <Site name="Total Commander" />.
          </strong>{' '}
          A shareware file manager with two file windows side by side.
        </li>
      </ul>

      <h2>Copy tools for large transfers</h2>
      <p>
        When one file fails, File Explorer pauses the copy and waits for you. A
        copy tool keeps going and tells you what it skipped.
      </p>
      <ul>
        <li>
          <strong>
            <Site name="TeraCopy" />.
          </strong>{' '}
          It replaces the copy and move functions in File Explorer. On an error
          it skips that file and carries on with the rest. It can check that
          each copy matches its source, and it queues transfers so they run one
          after another. It has a free version, and commercial use needs the Pro
          version.
        </li>
        <li>
          <strong>Robocopy.</strong> A command-line tool that comes with
          Windows. It copies whole folder trees, and its /Z switch restarts a
          copy that was interrupted.
        </li>
      </ul>

      <h2>Rule-based sorters</h2>
      <p>
        If the same kinds of files go to the same folders every day, write the
        rule once and let an app move them.
      </p>
      <ul>
        <li>
          <strong>
            <Site name="DropIt" />.
          </strong>{' '}
          Free and open source. You write rules that match files by name, size,
          date or content, and each rule moves, copies, renames or compresses
          the files it matches. It can also scan a folder on a timer. Its site
          lists version 8.5.1, from 2018, as the latest.
        </li>
        <li>
          <strong>
            <Site name="File Juggler" />.
          </strong>{' '}
          A paid file organizer whose rules rename, move and delete files. It
          can read a document and use what it finds, such as a date, in the new
          file name.
        </li>
      </ul>

      <h2>Find the file first</h2>
      <p>
        <Site name="Everything" /> finds files and folders by name as you type.
        It is a free download. You can drag a result out of its window into a
        folder, an app or a shelf.
      </p>

      <h2>A shelf for moves that end in another app</h2>
      <p>
        The tools above help with moves between folders. Many moves end
        somewhere else, such as an email, a chat, an upload page or a design
        app. Windows makes you hold the mouse button down until you reach the
        target, so you arrange windows first, or the drag is lost.
      </p>
      <p>
        <Link href="/">Holdem</Link> is a drag and drop shelf for Windows 10 and
        11. You drop files on a small floating window, let go, switch to the
        target, then drag them out. It also takes images and links from a
        browser, text, email attachments and emails from classic Outlook. You
        can keep several shelves, one per task, and collect files from many
        folders before dragging them all out at once.
      </p>
      <p>
        The Microsoft Store version is a one-time purchase of {STORE_PRICE} in
        the US, with a {STORE_TRIAL}. A free, open-source version without edge
        peek is on GitHub. Other shelf apps for Windows include Dropshelf,
        DropPoint and Tokri. The <Link href="/vs">comparison pages</Link> cover
        how they differ.
      </p>
      <p>
        A shelf is the wrong tool for some jobs. It doesn&apos;t copy faster
        than File Explorer, sort files by rule or search your drives. Use it
        next to the tools above. <Link href="/vs/dropit">Holdem vs DropIt</Link>{' '}
        covers the difference between a shelf and a sorter.
      </p>

      <h2>A setup that covers most days</h2>
      <ul>
        <li>File Explorer or a dual-pane file manager for browsing.</li>
        <li>Everything for finding a file by name.</li>
        <li>TeraCopy for large transfers.</li>
        <li>DropIt or File Juggler for the Downloads folder.</li>
        <li>Holdem for files that go into an email, a chat or another app.</li>
      </ul>

      <h2>Sources</h2>
      <ul>
        {APPS.filter((a) => a.name !== 'Holdem').map((a) => (
          <li key={a.name}>
            <a href={a.url} target="_blank" rel="noopener noreferrer">
              {a.name}
            </a>{' '}
            (its own website, checked December 29, 2026)
          </li>
        ))}
      </ul>
    </SeoArticle>
  )
}
