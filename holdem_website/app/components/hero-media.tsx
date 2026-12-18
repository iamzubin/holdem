'use client'
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

// The interactive demo is large and only useful with a mouse, so it loads
// only when someone asks for it.
const HoldemDemo = dynamic(
  () => import('./holdem-demo').then((m) => m.HoldemDemo),
  { ssr: false },
)

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [finePointer, setFinePointer] = useState(false)
  const [showDemo, setShowDemo] = useState(false)

  useEffect(() => {
    setFinePointer(window.matchMedia('(pointer: fine)').matches)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedMotion(true)
      videoRef.current?.pause()
    }
  }, [])

  return (
    <div className="mx-auto w-full max-w-5xl">
      {showDemo ? (
        <HoldemDemo />
      ) : (
        <figure className="rounded-[28px] bg-white/60 p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_30px_60px_-30px_rgb(0_0_0/0.35)] ring-1 ring-black/5 sm:p-2.5">
          <video
            ref={videoRef}
            autoPlay={!reducedMotion}
            controls={reducedMotion}
            loop
            muted
            playsInline
            preload="auto"
            poster="/assets/hero-poster.jpg"
            width={1920}
            height={1080}
            className="aspect-video h-auto w-full rounded-[22px] bg-black/5"
            aria-label="Holdem demo video: the shelf peeks in from the screen edge during a drag, collects files from Explorer, Teams and Edge, and drags them all into an Outlook email"
          >
            <source src="/assets/herovideo.mp4" type="video/mp4" />
          </video>
          <figcaption className="sr-only">
            Collect files from several places onto the shelf, then drag them all
            out at once.
          </figcaption>
        </figure>
      )}
      {finePointer && (
        <div className="mt-3 text-center">
          <button
            onClick={() => setShowDemo((v) => !v)}
            aria-pressed={showDemo}
            className="text-ink-subtle hover:text-ink text-xs underline decoration-current/30 underline-offset-4"
          >
            {showDemo ? 'Watch the video' : 'Try the interactive demo'}
          </button>
        </div>
      )}
    </div>
  )
}
