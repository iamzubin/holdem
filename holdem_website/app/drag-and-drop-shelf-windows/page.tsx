import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../components/seo-article'
import { STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

export const metadata: Metadata = seoMetadata({
  path: '/drag-and-drop-shelf-windows',
  title: 'A drag and drop shelf for Windows 10 and 11',
  description:
    'Holdem is a drag and drop shelf for Windows. Drop files, images, links and text on a small floating window, go where you need, then drag them out. Shake or Win+Shift+H opens it, and the Store version adds edge peek.',
  keywords: [
    'drag and drop shelf Windows',
    'file shelf Windows',
    'floating shelf Windows 11',
    'drag and drop shelf',
    'file staging area Windows',
  ],
})

const faqs = [
  {
    q: 'What is a drag and drop shelf?',
    a: 'A shelf is a small floating window that holds files while you move between windows. You drop files on it, go to another folder, email or chat, and drag them off into place. Holdem is a shelf for Windows 10 and 11.',
  },
  {
    q: 'How do I open the shelf in Holdem?',
    a: 'In the Microsoft Store version, start dragging a file and the shelf peeks in from the nearest screen edge. You can also shake the mouse while dragging, press Win+Shift+H, or use the tray icon menu.',
  },
  {
    q: 'Does the shelf move or copy my files?',
    a: 'A file you drop on the shelf stays where it is. Holdem only remembers its location. Content that exists only on the shelf, such as a text snippet or an email attachment, is saved in the app-data folder Holdem keeps on your PC.',
  },
  {
    q: 'Do my files leave my computer?',
    a: 'No. Holdem needs no account and never uploads your files. Usage data is off unless you agree to it on first start.',
  },
  {
    q: 'What does Holdem cost?',
    a: `Holdem is a one-time purchase of ${STORE_PRICE} in the US on the Microsoft Store, with a ${STORE_TRIAL}. A free, open-source version without edge peek is also available.`,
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
    href: '/guides/drag-outlook-emails-and-attachments',
    label: 'Outlook emails and attachments',
  },
  {
    href: '/guides/apps-for-moving-files-windows',
    label: 'Apps for moving files on Windows',
  },
  { href: '/vs', label: 'Compare shelf apps' },
  { href: '/download', label: 'Download' },
]

export default function ShelfPage() {
  return (
    <SeoArticle
      path="/drag-and-drop-shelf-windows"
      eyebrow="Drag and drop shelf"
      title="A drag and drop shelf for Windows"
      lead="Holdem is a small floating shelf that holds files while you drag them between windows. Drop things on it, go to another folder, an email, a chat or a browser tab, then drag them off into place."
      faqs={faqs}
      related={related}
    >
      <h2>Why use a shelf</h2>
      <p>
        Moving files on Windows usually means arranging two windows side by
        side, or holding the mouse button down while you hunt for the target
        folder. Let go too early and the drag is lost. A shelf gives the files a
        place to wait. You let go of the mouse, go wherever you need, and pick
        them up again.
      </p>

      <h2>Opening the shelf</h2>
      <ul>
        <li>
          <strong>Edge peek</strong> (Microsoft Store version). When you start
          dragging a file, the shelf leans in, half hidden, from the screen edge
          nearest the pointer. Drag onto it to bring it fully out and drop. Drag
          elsewhere and it slides away. It stays away in full-screen apps, in
          apps where shaking is off, and while you move windows.
        </li>
        <li>
          <strong>Shake</strong> the mouse while dragging to open the shelf at
          the pointer. Shaking is off by default in drawing, 3D and CAD apps,
          and you can turn it off for any other app.
        </li>
        <li>
          <strong>Win+Shift+H</strong> opens the shelf at the pointer. You can
          change the hotkey in Settings.
        </li>
        <li>
          The <strong>tray icon menu</strong>, which also has &quot;Add
          clipboard to shelf&quot;.
        </li>
      </ul>

      <h2>What the shelf takes</h2>
      <ul>
        <li>Files and folders from File Explorer or any app.</li>
        <li>
          Images and links dragged from a browser. A link that points straight
          to an image is downloaded as the image. Other links are saved as
          internet shortcut files without visiting the site.
        </li>
        <li>Text snippets, saved as text files.</li>
        <li>
          Email attachments, and emails dragged out of classic Outlook, saved as
          .msg files.
        </li>
        <li>Images from chat apps.</li>
        <li>Files dragged out of ZIP folders, 7-Zip or WinRAR.</li>
        <li>Items you paste with Ctrl+V.</li>
      </ul>

      <h2>What you can do with items</h2>
      <p>
        Drag one item or a whole selection out into any app. Open the item list
        to see the items on a shelf in list or grid view. Press Space to preview
        an item and use the arrow keys to step through the rest. Right-click to
        copy items as files (Ctrl+C) or copy their paths, copy them to a folder,
        or compress them into a ZIP file.
      </p>
      <p>
        You can resize images to 50%, 25%, or to fit within 1920 or 1280 pixels,
        and convert them to PNG or JPEG. Holdem adds the result as a new item
        and never changes the original. Pin items so Clear leaves them on the
        shelf, and undo a remove or clear.
      </p>

      <h2>Several shelves</h2>
      <p>
        Keep one shelf per task. Each shelf is a tab in the item list. Switch
        with Ctrl+Tab and move items between them. Holdem keeps a closed shelf
        for 7 days, and Ctrl+Shift+T reopens it. Items stay on the shelf across
        restarts and updates. Items on an offline drive or network share stay,
        grayed out, and work again when the drive is back.
      </p>

      <h2>When a drop fails</h2>
      <p>
        Holdem says why. The item may be too large, the app may not have handed
        over the file, the disk may be full, security software may have blocked
        the save, the item may already be on the shelf, or Windows may have
        blocked a drag from an app running as administrator.
      </p>

      <h2>Windows details</h2>
      <p>
        Holdem runs on Windows 10 version 1809 or later and Windows 11, 64-bit.
        It has a light, dark or system theme, a translucent Mica backdrop on
        Windows 11, and 25 languages. It starts with Windows, and you can turn
        that off. See the <Link href="/guides">guides</Link> for step-by-step
        walkthroughs.
      </p>
    </SeoArticle>
  )
}
