import Link from 'next/link'
import { Check, ChevronDown } from 'lucide-react'
import { DropDock } from './components/drop-dock'
import { FeatureCards } from './components/feature-cards'
import { GetHoldem } from './components/get-holdem'
import { HeroMedia } from './components/hero-media'
import { StoreBadge } from './components/store-badge'
import { OSS_SECTION_PATH, STORE_PRICE, STORE_TRIAL } from '@/lib/constants'

const FAQS = [
  {
    q: 'What is Holdem?',
    a: 'Holdem is a floating drag-and-drop shelf for Windows 10 and 11. You drop files, images, links or text on it, go to another folder, email or chat, then drag them out. You open it by shaking the mouse while dragging or pressing Win+Shift+H. In the Microsoft Store version, the shelf also peeks in from the screen edge when you start dragging a file.',
  },
  {
    q: 'What is the difference between the Store version and the open-source version?',
    a: `The Microsoft Store version gets every new feature, starting with edge peek and a new app icon, and the Store keeps it updated. The open-source version on GitHub has no edge peek, so you open the shelf yourself each time. It keeps the features it has today and only gets bug fixes.`,
  },
  {
    q: 'How much does Holdem cost?',
    a: `The Microsoft Store version is a one-time purchase of ${STORE_PRICE} in the US, with a ${STORE_TRIAL}. When the trial ends, Windows stops opening Holdem and offers to buy it. Prices in other regions are set by the Store. There is no subscription. A free, open-source version without edge peek is also available.`,
  },
  {
    q: 'Which Windows versions are supported?',
    a: 'Windows 10 version 1809 or later and Windows 11, 64-bit (x64).',
  },
  {
    q: 'How do I open the shelf?',
    a: 'Shake the mouse while dragging, or press Win+Shift+H. In the Store version, the shelf also peeks in from the nearest screen edge when you start dragging a file. The tray icon menu opens it too.',
  },
  {
    q: 'What can I drop on the shelf?',
    a: 'Files and folders, images and links from a browser, text snippets, email attachments, emails from classic Outlook, images from chat apps, and files from ZIP folders, 7-Zip or WinRAR. You can also paste onto the shelf with Ctrl+V.',
  },
  {
    q: 'Do my files leave my PC?',
    a: 'No. Holdem needs no account and never uploads your files. Usage data is off unless you agree to it on first start, and you can change that in Settings.',
  },
  {
    q: 'I use the GitHub version. How do I switch?',
    a: 'Install the Store version. When it starts, it closes the GitHub copy, and the GitHub copy stops opening the shelf when Windows starts.',
  },
  {
    q: 'Is Holdem a Dropover alternative for Windows?',
    a: 'Yes. Dropover is Mac-only. Holdem brings the same shelf to Windows, built with Tauri and Rust.',
  },
  {
    q: 'I move files all day on Windows. Will Holdem help?',
    a: 'Yes, when the files go into another app or come from several folders. Drop them on the shelf, switch to the email, chat, upload page or folder, then drag them out. For moves between two folders you can see at once, File Explorer or a dual-pane file manager is enough. For large transfers, use a copy tool such as TeraCopy.',
  },
  {
    q: 'Is Holdem a file manager?',
    a: 'No. Holdem is a drag and drop shelf. It holds files while you move between windows, and it works next to File Explorer or any file manager, including Files, OneCommander, Directory Opus and Total Commander.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const STORE_POINTS = [
  'Shake, hotkey, several shelves, preview and image tools',
  'Edge peek',
  'The new app icon',
  'Every new feature from here on',
  'Updates through the Microsoft Store',
]

const OSS_POINTS = [
  'Shake, hotkey, shelves, preview and image tools',
  'No edge peek: you open the shelf yourself',
  'Checks GitHub for updates and asks before installing',
  'MIT-licensed source on GitHub',
]

function SectionHeading({
  id,
  title,
  muted,
}: {
  id?: string
  title: string
  muted: string
}) {
  return (
    <h2
      id={id}
      className="mx-auto max-w-3xl text-center text-4xl leading-[1.05] font-light tracking-[-0.035em] sm:text-5xl md:text-6xl"
    >
      {title}
      <br />
      <span className="text-ink-subtle">{muted}</span>
    </h2>
  )
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero: plain server HTML so crawlers and LCP never wait on JS. */}
      <section className="flex flex-col items-center pt-10 text-center sm:pt-16">
        <img
          src="/holdem-icon.svg"
          alt=""
          width={88}
          height={88}
          className="size-[72px] drop-shadow-[0_12px_20px_rgb(68_80_191/0.25)] sm:size-[88px]"
        />
        <p className="text-ink-muted mt-4 text-[15px]">
          Holdem, a drag and drop shelf for Windows
        </p>
        <h1 className="mt-5 max-w-4xl text-[2.2rem] leading-[1.04] font-light tracking-[-0.045em] sm:text-6xl md:text-7xl">
          A shelf for your files,
          <br />
          <span className="text-ink-subtle">right where you drag.</span>
        </h1>
        <p className="text-ink-muted mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
          Drop files on the shelf, go to another folder, email or chat, then
          drag them out. You don&apos;t need two windows side by side.
        </p>
        <GetHoldem className="mt-9" />
      </section>

      <section aria-label="Demo" className="mt-16 sm:mt-20">
        <HeroMedia />
      </section>

      <section className="mt-28 text-center sm:mt-36">
        <p className="text-ink-subtle mb-6 text-sm">
          Drop almost anything on it
        </p>
        <DropDock />
        <p className="text-ink-muted mx-auto mt-6 max-w-lg text-sm leading-relaxed">
          Files and folders, images and links from a browser, text, email
          attachments, Outlook emails, chat images, and files from ZIP, 7-Zip or
          WinRAR. Or paste with Ctrl+V.
        </p>
      </section>

      <section className="mt-28 sm:mt-40">
        <SectionHeading
          id="features"
          title="Collect as you go."
          muted="Drag it all out at once."
        />
        <div className="mt-14 sm:mt-20">
          <FeatureCards />
        </div>
      </section>

      <section className="mt-28 sm:mt-40">
        <SectionHeading
          id="compare"
          title="New features ship"
          muted="in the Store version."
        />
        <p className="text-ink-muted mx-auto mt-6 max-w-xl text-center leading-relaxed">
          The Microsoft Store version is where Holdem grows. The free
          open-source version has no edge peek and only gets bug fixes.
        </p>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-[1.25fr_1fr]">
          <div className="bg-night text-night-ink relative flex flex-col overflow-hidden rounded-[28px] p-7 sm:p-10">
            <img
              src="/assets/objects/gift.png"
              alt=""
              width={256}
              height={256}
              loading="lazy"
              className="absolute -top-2 right-4 size-24 rotate-12 drop-shadow-[0_20px_24px_rgb(0_0_0/0.45)] sm:right-8 sm:size-32"
            />
            <p className="bg-lavender text-ink self-start rounded-full px-3 py-1 text-xs font-medium">
              Recommended
            </p>
            <h3 className="mt-5 text-3xl font-medium tracking-[-0.03em]">
              Microsoft Store
            </h3>
            <p className="text-night-muted mt-1 text-sm">
              {STORE_PRICE} one-time purchase · {STORE_TRIAL}
            </p>
            <ul className="mt-7 mb-9 flex-1 space-y-3 text-[15px]">
              {STORE_POINTS.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check
                    aria-hidden
                    className="text-lavender mt-0.5 size-4 shrink-0"
                    strokeWidth={2.5}
                  />
                  {p}
                </li>
              ))}
            </ul>
            <StoreBadge theme="light" height={48} />
          </div>

          <div
            id="open-source"
            className="border-hairline flex flex-col rounded-[28px] border p-7 sm:p-10"
          >
            <img
              src="/assets/objects/bug.png"
              alt=""
              width={256}
              height={256}
              loading="lazy"
              className="size-12 -rotate-12 opacity-90"
            />
            <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em]">
              Open-source version
            </h3>
            <p className="text-ink-subtle mt-1 text-sm">
              Free on GitHub · MIT license
            </p>
            <ul className="text-ink-muted mt-7 mb-9 flex-1 space-y-3 text-sm">
              {OSS_POINTS.map((p) => (
                <li key={p} className="flex gap-3">
                  <span
                    aria-hidden
                    className="bg-ink-subtle mt-2 size-1 shrink-0 rounded-full"
                  />
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={OSS_SECTION_PATH}
              className="text-ink-muted hover:text-ink self-start text-sm underline decoration-current/30 underline-offset-4"
            >
              Download the open-source version
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-2xl sm:mt-40">
        <h2 className="text-center text-3xl font-light tracking-[-0.03em] sm:text-4xl">
          Questions
        </h2>
        <div className="divide-hairline border-hairline mt-10 divide-y border-y">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                {/* A heading, so search and answer engines read each
                    question as one. It looks the same as before. */}
                <h3 className="text-[15px] font-medium">{f.q}</h3>
                <ChevronDown
                  aria-hidden
                  className="text-ink-subtle size-4 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="text-ink-muted pb-5 text-[15px] leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
        <p className="text-ink-subtle mt-6 text-center text-sm">
          More in the{' '}
          <Link href="/docs" className="hover:text-ink underline">
            docs
          </Link>
          , the{' '}
          <Link href="/changelog" className="hover:text-ink underline">
            changelog
          </Link>{' '}
          and the guide to{' '}
          <Link
            href="/guides/apps-for-moving-files-windows"
            className="hover:text-ink underline"
          >
            apps for moving files on Windows
          </Link>
          .
        </p>
      </section>

      <section className="mt-28 flex flex-col items-center text-center sm:mt-40">
        <img
          src="/holdem-icon.svg"
          alt=""
          width={64}
          height={64}
          loading="lazy"
          className="drop-shadow-[0_10px_16px_rgb(68_80_191/0.25)]"
        />
        <h2 className="mt-6 text-4xl leading-[1.05] font-light tracking-[-0.04em] sm:text-6xl">
          Hold &apos;em here.
          <br />
          <span className="text-ink-subtle">Drop &apos;em anywhere.</span>
        </h2>
        <GetHoldem className="mt-9" />
      </section>
    </main>
  )
}
