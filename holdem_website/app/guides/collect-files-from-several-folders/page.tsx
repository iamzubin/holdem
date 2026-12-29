import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../../components/seo-article'

export const metadata: Metadata = seoMetadata({
  path: '/guides/collect-files-from-several-folders',
  title: 'How to collect files from several folders on Windows',
  description:
    'Pick files from many folders as you browse, keep them on one shelf, then drag them all into an email, upload page or album at once. Works on Windows 10 and 11.',
  keywords: [
    'collect files from multiple folders',
    'select files from different folders Windows',
    'gather files from several folders',
    'drag multiple files from different folders',
    'file staging area Windows',
  ],
})

const howTo = {
  name: 'Collect files from several folders with Holdem',
  steps: [
    {
      name: 'Name a shelf for the job',
      text: 'Open the item list and add a shelf tab, for example "Album picks". Add more tabs for other jobs, such as "Print order" and "Instagram".',
    },
    {
      name: 'Browse and drop',
      text: 'Go through the folders. Each time you find files you want, select them and drag them onto the shelf.',
    },
    {
      name: 'Check what you picked',
      text: 'Open the item list in grid view. Press Space to preview an item and use the arrow keys to step through the rest.',
    },
    {
      name: 'Drag everything out',
      text: 'Select all the items on the shelf and drag them into the email, upload page or album in one go.',
    },
  ],
}

const faqs = [
  {
    q: 'Can I keep several collections at once?',
    a: 'Yes. Each shelf is a tab in the item list. Switch with Ctrl+Tab and move items between shelves.',
  },
  {
    q: 'What happens if I close a shelf by mistake?',
    a: 'Holdem keeps a closed shelf for 7 days. Reopen it with Ctrl+Shift+T, or right-click a tab and reopen it from there.',
  },
  {
    q: 'Will my picks survive a restart?',
    a: 'Yes. The shelf keeps its items across restarts and updates. Items on an offline drive or network share stay on the shelf, grayed out, and work again when the drive is back.',
  },
  {
    q: 'Does Holdem copy my files?',
    a: 'No. A dropped file stays where it is. Holdem only remembers its location, so a big photo shoot takes no extra disk space.',
  },
]

const related = [
  {
    href: '/drag-and-drop-shelf-windows',
    label: 'Drag and drop shelf for Windows',
  },
  {
    href: '/guides/move-files-between-windows',
    label: 'Move files between windows',
  },
  {
    href: '/guides/attach-files-from-different-folders',
    label: 'Attach files from different folders',
  },
  {
    href: '/guides/drag-outlook-emails-and-attachments',
    label: 'Outlook emails and attachments',
  },
  { href: '/download', label: 'Download' },
]

export default function CollectFilesGuide() {
  return (
    <SeoArticle
      path="/guides/collect-files-from-several-folders"
      eyebrow="Guide"
      title="How to collect files from several folders"
      lead="In File Explorer, a selection stays inside one folder. When the files you need are spread across many folders, you end up copying them somewhere first. A shelf lets you pick them as you go."
      faqs={faqs}
      howTo={howTo}
      related={related}
    >
      <h2>An example: picking photos from a wedding shoot</h2>
      <p>
        A photographer has a shoot split into folders: Pictures, Weddings, Maya
        and Tom, then Ceremony, Reception and Portraits. The couple wants an
        album, a print order and a few photos for Instagram.
      </p>
      <p>
        With three shelves named &quot;Album picks&quot;, &quot;Print
        order&quot; and &quot;Instagram&quot;, the photographer browses each
        folder in large icons, selects the favorites and drops them on the right
        shelf. Nothing is copied or renamed along the way. At the end,
        &quot;Album picks&quot; holds every chosen photo from every folder,
        ready to drag into the album software, an upload page or an email.
      </p>

      <h2>Why not copy everything into one folder</h2>
      <p>
        A temporary folder works, but it duplicates files and leaves a folder to
        clean up afterward. The shelf only remembers where each file is. When
        you are done, clear the shelf. Pin the items you want to keep, and Clear
        leaves them in place.
      </p>

      <h2>Tools for checking your picks</h2>
      <ul>
        <li>Grid view in the item list shows thumbnails of images.</li>
        <li>Space previews an item. The arrow keys step through the rest.</li>
        <li>
          Right-click to copy items to a folder or compress them into a ZIP
          file, if the recipient wants one file.
        </li>
        <li>
          Resize images to 50%, 25%, or to fit within 1920 or 1280 pixels, and
          convert them to PNG or JPEG. Holdem adds the result as a new item and
          never changes the original.
        </li>
        <li>Undo a remove or clear if you take something off by mistake.</li>
      </ul>

      <h2>It works for any kind of file</h2>
      <p>
        The same steps work for receipts for an expense claim. The shelf also
        takes images and links from a browser, text snippets and email
        attachments. See the{' '}
        <Link href="/drag-and-drop-shelf-windows">shelf overview</Link> for
        everything it takes.
      </p>
    </SeoArticle>
  )
}
