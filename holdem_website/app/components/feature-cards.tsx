import { Asterisk } from 'lucide-react'

// Every claim here comes from holdem-store-launch/content/facts.md.
const CARDS: {
  title: string
  titleMuted: string
  body: string
  chips: string[]
  image: string
  tilt: string
  storeOnly?: boolean
}[] = [
  {
    title: 'Edge peek.',
    titleMuted: 'No need to open it.',
    body: 'When you start dragging a file, the shelf leans in, half hidden, from the screen edge nearest the pointer. Drag onto it to bring it out and drop. Drag elsewhere and it slides away.',
    chips: ['On by default', 'Stays away in full-screen apps'],
    image: '/assets/objects/peek.png',
    tilt: '-6deg',
    storeOnly: true,
  },
  {
    title: 'Shake to open.',
    titleMuted: 'Or press Win+Shift+H.',
    body: 'Start dragging, then shake the mouse. The shelf opens at the pointer. Shaking is off by default in drawing, 3D and CAD apps, and you can turn it off for any other app.',
    chips: ['Mouse shake', 'Win+Shift+H', 'Tray menu'],
    image: '/assets/objects/shake.png',
    tilt: '8deg',
  },
  {
    title: 'A shelf per task.',
    titleMuted: 'Closed ones come back.',
    body: 'Keep several shelves as tabs and move items between them. Holdem keeps a closed shelf for 7 days. Items stay on the shelf across restarts and updates.',
    chips: ['Tabs', 'Ctrl+Tab', 'Ctrl+Shift+T'],
    image: '/assets/objects/shelves.png',
    tilt: '-4deg',
  },
  {
    title: 'Space to preview.',
    titleMuted: 'Then copy, zip or pin.',
    body: 'Step through items with the arrow keys. Copy items as files to paste into Explorer, mail or chat, copy them to a folder, or compress them into a ZIP file. Pinned items stay when you clear the shelf.',
    chips: ['Ctrl+C', 'Copy to folder', 'ZIP', 'Pin', 'Undo', 'F2 rename'],
    image: '/assets/objects/actions.png',
    tilt: '6deg',
  },
  {
    title: 'Resize and convert.',
    titleMuted: 'The original stays.',
    body: 'Shrink an image or convert it to PNG or JPEG. Holdem adds the result as a new item and never changes the original.',
    chips: ['50%', '25%', '1920 px', '1280 px', 'PNG', 'JPEG'],
    image: '/assets/objects/images.png',
    tilt: '-8deg',
  },
]

export function FeatureCards() {
  return (
    <div className="mx-auto max-w-5xl">
      {CARDS.map((c, i) => (
        <article
          key={c.title}
          // Each card sticks a little lower than the one before, so they stack
          // up as you scroll.
          style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}
          className="bg-night text-night-ink sticky mb-8 overflow-hidden rounded-[28px] shadow-[0_-1px_0_rgb(255_255_255/0.06)_inset,0_30px_60px_-30px_rgb(0_0_0/0.5)] last:mb-0"
        >
          <div className="grid min-h-[25rem] gap-6 p-7 sm:p-10 md:grid-cols-[1fr_15rem] md:items-center md:gap-10 md:p-14">
            <div className="flex justify-start md:order-2 md:justify-center">
              <img
                src={c.image}
                alt=""
                width={256}
                height={256}
                loading="lazy"
                style={{ '--tilt': c.tilt } as React.CSSProperties}
                className="float size-24 rotate-[var(--tilt)] drop-shadow-[0_24px_30px_rgb(0_0_0/0.45)] sm:size-32 md:size-56"
              />
            </div>
            <div className="md:order-1">
              {c.storeOnly && (
                <p className="bg-lavender text-ink mb-5 inline-block rounded-full px-3 py-1 text-xs font-medium">
                  Microsoft Store version
                </p>
              )}
              <h3 className="text-[1.9rem] leading-[1.02] font-medium tracking-[-0.035em] sm:text-5xl md:text-6xl">
                {c.title}
                <br />
                <span className="text-night-muted">{c.titleMuted}</span>
              </h3>
              <ul className="mt-8 flex flex-wrap gap-1.5">
                {c.chips.map((chip) => (
                  <li
                    key={chip}
                    className="bg-night-3 text-night-ink/90 rounded-full px-3 py-1 text-xs"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <p className="text-night-ink/80 mt-5 flex max-w-xl gap-2.5 text-[15px] leading-relaxed">
                <Asterisk
                  aria-hidden
                  className="text-night-muted mt-0.5 size-5 shrink-0"
                  strokeWidth={1.5}
                />
                {c.body}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
