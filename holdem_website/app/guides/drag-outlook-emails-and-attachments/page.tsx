import type { Metadata } from 'next'
import Link from 'next/link'
import { SeoArticle, seoMetadata } from '../../components/seo-article'

export const metadata: Metadata = seoMetadata({
  path: '/guides/drag-outlook-emails-and-attachments',
  title: 'Drag Outlook emails and attachments to another app',
  description:
    'Drag attachments and whole emails out of classic Outlook onto a shelf, then into another email, a chat or a folder. Emails are saved as .msg files. Windows 10 and 11.',
  keywords: [
    'drag Outlook attachments',
    'drag email out of Outlook',
    'save Outlook email as msg drag',
    'forward attachments to Teams',
    'Outlook attachment to folder',
  ],
})

const howTo = {
  name: 'Move Outlook emails and attachments with Holdem',
  steps: [
    {
      name: 'Drag from Outlook',
      text: 'In classic Outlook, start dragging an attachment from an open email, or an email from the message list.',
    },
    {
      name: 'Drop on the shelf',
      text: 'Shake the mouse to open the shelf at the pointer, then drop. In the Microsoft Store version, you can also drag onto the shelf when it peeks in from the screen edge.',
    },
    {
      name: 'Collect more',
      text: 'Repeat for other emails and attachments. Everything waits on the shelf.',
    },
    {
      name: 'Drag to the destination',
      text: 'Open a new email, a chat, or a folder, and drag the items off the shelf into it.',
    },
  ],
}

const faqs = [
  {
    q: 'What format does Holdem save emails in?',
    a: 'Emails dragged out of classic Outlook are saved as .msg files, which Outlook can open again.',
  },
  {
    q: 'Where are attachments stored?',
    a: 'Content that exists only on the shelf, such as an email attachment, is saved in the app-data folder Holdem keeps on your PC. Items you remove are kept there for 7 days, then moved to the Recycle Bin.',
  },
  {
    q: 'Can I rename a saved attachment?',
    a: 'Yes. Press F2 to rename items Holdem saved itself, such as attachments, text notes and links.',
  },
  {
    q: 'Does this work with the new Outlook?',
    a: 'Holdem takes emails dragged out of classic Outlook and saves them as .msg files. This guide is written for classic Outlook.',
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
    href: '/guides/collect-files-from-several-folders',
    label: 'Collect files from several folders',
  },
  { href: '/download', label: 'Download' },
]

export default function OutlookGuide() {
  return (
    <SeoArticle
      path="/guides/drag-outlook-emails-and-attachments"
      eyebrow="Guide"
      title="How to drag Outlook emails and attachments to another app"
      lead="Forwarding a few attachments to a chat, or filing an email in a project folder, usually means saving each file first. Holdem takes attachments and whole emails straight from classic Outlook."
      faqs={faqs}
      howTo={howTo}
      related={related}
    >
      <h2>What you can drag out of Outlook</h2>
      <ul>
        <li>
          <strong>Attachments</strong>, dragged from an email.
        </li>
        <li>
          <strong>Whole emails</strong> from the message list, saved as .msg
          files.
        </li>
      </ul>
      <p>
        Both stay on the shelf until you drag them somewhere else or remove
        them. They survive a restart, so you can collect them today and send
        them tomorrow.
      </p>

      <h2>Common uses</h2>
      <ul>
        <li>
          Send the attachments from several emails to a colleague in one new
          email.
        </li>
        <li>Share a contract from an email in a Teams or other chat window.</li>
        <li>
          File an email and its attachments in a project folder in File
          Explorer.
        </li>
        <li>
          Compress several attachments into one ZIP file from the item list,
          then send that.
        </li>
      </ul>

      <h2>Other things the shelf takes</h2>
      <p>
        The shelf also takes images from chat apps, images and links from a
        browser, and files dragged out of ZIP folders, 7-Zip and WinRAR. See the{' '}
        <Link href="/drag-and-drop-shelf-windows">shelf overview</Link> for the
        full list.
      </p>

      <h2>If a drop doesn&apos;t work</h2>
      <p>
        Holdem tells you why a drop couldn&apos;t be added. The app may not have
        handed over the file, the disk may be full, or security software may
        have blocked the save.
      </p>
    </SeoArticle>
  )
}
