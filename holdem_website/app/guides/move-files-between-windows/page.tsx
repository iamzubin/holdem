import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../../components/seo-article'

export const metadata: Metadata = seoMetadata({
  path: '/guides/move-files-between-windows',
  title: 'Move files between windows without side by side',
  description:
    'Move files between folders and apps on Windows 10 and 11 without arranging two windows side by side. Drop them on a shelf, switch windows, then drag them out.',
  keywords: [
    'move files between windows',
    'drag files between windows Windows 11',
    'drag and drop between apps',
    'drag files without side by side',
    'move files between folders Windows',
  ],
})

const howTo = {
  name: 'Move files between windows with Holdem',
  steps: [
    {
      name: 'Start dragging',
      text: 'Select the files in File Explorer or any app and start dragging them.',
    },
    {
      name: 'Open the shelf',
      text: 'In the Microsoft Store version, the shelf peeks in from the nearest screen edge. Drag onto it to bring it out. You can also shake the mouse while dragging to open the shelf at the pointer.',
    },
    {
      name: 'Drop and let go',
      text: 'Drop the files on the shelf and release the mouse button. The files stay on the shelf.',
    },
    {
      name: 'Go to the target',
      text: 'Switch to the folder, email, chat or browser tab where the files should go. Use the taskbar, Alt+Tab or another virtual desktop.',
    },
    {
      name: 'Drag them out',
      text: 'Drag one item or the whole selection from the shelf into the target.',
    },
  ],
}

const faqs = [
  {
    q: 'Why not just put two windows side by side?',
    a: 'That works for two windows you already have open. It gets slow when the target is buried in another app, on another virtual desktop, or behind a dialog. With a shelf you never have to arrange windows.',
  },
  {
    q: 'What if I let go of the mouse too early?',
    a: 'Without a shelf the drag is lost and you start again. With Holdem you drop the files on the shelf first, so letting go is part of the plan.',
  },
  {
    q: 'Can I open the shelf without dragging?',
    a: 'Yes. Press Win+Shift+H to open it at the pointer, or use the tray icon menu. You can then paste files onto it with Ctrl+V.',
  },
  {
    q: 'Does dropping a file on the shelf move it?',
    a: 'No. A dropped file stays where it is, and Holdem remembers its location. Where it ends up depends on the app you drag it into.',
  },
]

const related = [
  {
    href: '/drag-and-drop-shelf-windows',
    label: 'Drag and drop shelf for Windows',
  },
  {
    href: '/guides/collect-files-from-several-folders',
    label: 'Collect files from several folders',
  },
  {
    href: '/guides/drag-outlook-emails-and-attachments',
    label: 'Outlook emails and attachments',
  },
  { href: '/download', label: 'Download' },
]

export default function MoveFilesGuide() {
  return (
    <SeoArticle
      path="/guides/move-files-between-windows"
      eyebrow="Guide"
      title="How to move files between windows without putting them side by side"
      lead="On Windows, dragging a file into another app means keeping the mouse button down until you reach the target. If the target is hidden, you have to arrange windows first. A shelf removes that step."
      faqs={faqs}
      howTo={howTo}
      related={related}
    >
      <h2>The problem with a long drag</h2>
      <p>
        A drag lasts only as long as you hold the button. While you hold it, you
        can hover over a taskbar button to bring its window forward, but that is
        slow and easy to get wrong. Finding a folder three levels deep while
        dragging is harder still. You end up arranging two windows side by side,
        or copying the files and pasting them later.
      </p>

      <h2>How the shelf helps</h2>
      <p>
        Holdem is a small floating window that holds the files for you. You drop
        them on it, let go, and do whatever you need to reach the target: open a
        new email, switch to a chat, scroll to the right folder. Then you drag
        the files off the shelf. The steps above work with File Explorer,
        Outlook, Teams, browsers and most other Windows apps.
      </p>

      <h2>Ways to open the shelf</h2>
      <p>
        Edge peek (Microsoft Store version) is the default. When you start
        dragging a file, the shelf leans in, half hidden, from the screen edge
        nearest the pointer. Drag elsewhere and it slides away. Return to its
        spot to call it back. It stays away in full-screen apps, in apps where
        shaking is off, and while you move windows.
      </p>
      <p>
        You can also shake the mouse while dragging, which opens the shelf right
        at the pointer, or press Win+Shift+H. Shaking is off by default in
        drawing, 3D and CAD apps, so it won&apos;t get in the way of a brush
        stroke.
      </p>

      <h2>More than files</h2>
      <p>
        The same steps work for images and links from a browser, text snippets,
        email attachments, images from chat apps and files dragged out of ZIP
        folders. See the{' '}
        <Link href="/drag-and-drop-shelf-windows">shelf overview</Link> for the
        full list.
      </p>

      <h2>If a drop doesn&apos;t work</h2>
      <p>
        Holdem says why a drop couldn&apos;t be added. One common cause is
        Windows itself, which blocks drags from an app running as administrator
        into an app that is not. Run both apps the same way and try again.
      </p>
    </SeoArticle>
  )
}
