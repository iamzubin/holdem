import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../../components/seo-article'

const PATH = '/guides/attach-files-from-different-folders'

export const metadata: Metadata = seoMetadata({
  path: PATH,
  title: 'Attach files from different folders to one email',
  description:
    'The Attach dialog on Windows selects files in one folder at a time. Here are four ways to attach or upload files from several folders at once, with and without another app.',
  keywords: [
    'attach files from different folders to email',
    'select files from multiple folders to attach',
    'attach multiple files from different folders Outlook',
    'upload files from different folders at once',
    'select files from different folders Windows',
  ],
})

const howTo = {
  name: 'Attach files from several folders with Holdem',
  steps: [
    {
      name: 'Start the email',
      text: 'Open a new message in Outlook, or in Gmail or another mail site in your browser.',
    },
    {
      name: 'Collect the files',
      text: 'Browse to each folder in File Explorer. Select the files you want and drag them onto the shelf. Shake the mouse while dragging to open the shelf at the pointer, or press Win+Shift+H. In the Microsoft Store version the shelf also peeks in from the screen edge when you start dragging.',
    },
    {
      name: 'Check what you picked',
      text: 'Open the item list. Press Space to preview an item and use the arrow keys to step through the rest.',
    },
    {
      name: 'Drag them into the message',
      text: 'Select all the items on the shelf and drag them into the message window in one go.',
    },
  ],
}

const faqs = [
  {
    q: 'Can I select files from different folders in the Attach dialog?',
    a: 'No. The file dialog on Windows shows one folder at a time, and a selection only covers files in that folder. When you open another folder, the earlier selection is gone.',
  },
  {
    q: 'How do I attach files from several folders in Outlook?',
    a: 'Without another app, click Attach once for each folder, or drag files into the message from each File Explorer window. With a shelf such as Holdem, drop the files on the shelf as you browse, then drag them all into the message at once.',
  },
  {
    q: 'Does this work with Gmail and other mail sites in a browser?',
    a: 'Yes. Drag the files from the shelf onto the message in the browser window. The same works for most upload pages that take a dropped file.',
  },
  {
    q: 'Can I send the files as one ZIP file?',
    a: 'Yes. In Holdem, select the items, right-click and compress them into a ZIP file. The ZIP file is added to the shelf, ready to drag into the message.',
  },
  {
    q: 'Does collecting files on the shelf copy them?',
    a: 'No. A file you drop on the shelf stays where it is. Holdem only remembers its location, so nothing is duplicated and there is no folder to clean up afterward.',
  },
]

const related = [
  {
    href: '/guides/collect-files-from-several-folders',
    label: 'Collect files from several folders',
  },
  {
    href: '/guides/drag-outlook-emails-and-attachments',
    label: 'Outlook emails and attachments',
  },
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

export default function AttachFilesGuide() {
  return (
    <SeoArticle
      path={PATH}
      eyebrow="Guide"
      title="How to attach files from different folders to one email"
      lead="The Attach dialog on Windows selects files in one folder at a time. When the files you need are in several folders, you either repeat the dialog for each folder or collect the files first. Here are four ways to do it."
      faqs={faqs}
      howTo={howTo}
      related={related}
      updated="2026-12-29"
    >
      <h2>Why the Attach dialog can&apos;t do it</h2>
      <p>
        A file dialog shows one folder. Ctrl+click and Shift+click select files
        inside that folder only. Open another folder and the dialog forgets the
        first selection. The same limit applies to the upload button on a web
        page, because it opens the same dialog.
      </p>

      <h2>Three ways without another app</h2>
      <ul>
        <li>
          <strong>Attach once per folder.</strong> Click Attach, pick the files
          in the first folder, then click Attach again for the next folder. This
          suits two or three folders.
        </li>
        <li>
          <strong>Search, then select.</strong> Type a search in the top folder
          in File Explorer. The results list files from every subfolder in one
          view, so Ctrl+click works across them. Drag the selection into the
          message. This works when the files share a name, a type or a date.
        </li>
        <li>
          <strong>Copy to a temporary folder.</strong> Copy the files into one
          new folder, select them all with Ctrl+A and drag them into the
          message. You then have a folder of duplicates to delete.
        </li>
      </ul>

      <h2>Why a shelf is quicker</h2>
      <p>
        With a shelf you pick files as you browse, in any order, from any
        folder, and nothing is copied. Holdem keeps the picks until you drag
        them out. If you get interrupted, the shelf keeps its items across
        restarts, so you can finish the email later.
      </p>
      <p>
        The steps above also work for a chat in Teams, an upload page in a
        browser, or a folder on another drive. See{' '}
        <Link href="/guides/collect-files-from-several-folders">
          collecting files from several folders
        </Link>{' '}
        for a longer example with several shelves.
      </p>

      <h2>If the files are too big for email</h2>
      <p>
        Mail services limit the size of a message. Compress the picks into a ZIP
        file from the shelf&apos;s right-click menu to send one smaller
        attachment. For photos, Holdem can resize images to 50%, 25%, or to fit
        within 1920 or 1280 pixels. It adds the result as a new item and never
        changes the original.
      </p>
    </SeoArticle>
  )
}
