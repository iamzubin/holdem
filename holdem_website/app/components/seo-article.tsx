import Link from 'next/link'
import { WEBSITE_URL } from '@/lib/constants'
import { GetHoldem } from './get-holdem'

// Shown on the page and in the Article schema. Change it when the copy
// changes. A page whose copy changed on another day passes its own `updated`.
const UPDATED = '2026-12-18'

function dateLabel(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export interface Faq {
  q: string
  a: string
}

export interface HowTo {
  name: string
  steps: { name: string; text: string }[]
}

// Shared frame for the guide and comparison pages: JSON-LD, the article
// body, a visible FAQ that matches the FAQ schema, related links and the
// Store call to action.
export function SeoArticle({
  path,
  eyebrow,
  title,
  lead,
  faqs,
  howTo,
  related,
  updated = UPDATED,
  children,
}: {
  path: string
  eyebrow: string
  title: string
  lead: React.ReactNode
  faqs: Faq[]
  howTo?: HowTo
  related: { href: string; label: string }[]
  // ISO date (YYYY-MM-DD) of the page's last copy change.
  updated?: string
  children: React.ReactNode
}) {
  const url = `${WEBSITE_URL}${path}`
  const section = path.startsWith('/guides/')
    ? { name: 'Guides', url: `${WEBSITE_URL}/guides` }
    : path.startsWith('/vs/')
      ? { name: 'Comparisons', url: `${WEBSITE_URL}/vs` }
      : null
  const crumbs = [
    { name: 'Holdem', url: WEBSITE_URL },
    ...(section ? [section] : []),
    { name: title, url },
  ]
  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      url,
      dateModified: updated,
      inLanguage: 'en',
      author: { '@id': `${WEBSITE_URL}/#author` },
      publisher: { '@id': `${WEBSITE_URL}/#author` },
      about: { '@id': `${WEBSITE_URL}/#app` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  if (howTo) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: howTo.name,
      step: howTo.steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    })
  }

  return (
    <main className="mx-auto max-w-3xl py-8">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <Link href="/" className="text-ink-subtle hover:text-ink text-sm">
        ← Back to Holdem
      </Link>
      <article className="prose prose-headings:tracking-tight prose-headings:font-semibold prose-a:text-primary prose-strong:text-ink prose-p:text-ink-muted prose-li:text-ink-muted mt-6 max-w-none">
        <p className="text-ink-subtle text-sm font-medium tracking-widest uppercase">
          {eyebrow}
        </p>
        <h1 className="!mb-4 text-3xl leading-tight font-light tracking-[-0.03em] md:text-5xl">
          {title}
        </h1>
        <p className="lead">{lead}</p>
        <p className="text-ink-subtle !mt-0 text-xs">
          Updated <time dateTime={updated}>{dateLabel(updated)}</time>
        </p>

        {howTo && (
          <>
            <h2>{howTo.name}</h2>
            <ol>
              {howTo.steps.map((s) => (
                <li key={s.name}>
                  <strong>{s.name}.</strong> {s.text}
                </li>
              ))}
            </ol>
          </>
        )}

        {children}

        <h2>Questions</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </article>

      <GetHoldem className="mt-12" />

      <nav
        aria-label="Related pages"
        className="border-hairline text-ink-subtle mt-12 flex flex-wrap justify-center gap-x-4 gap-y-2 border-t pt-6 text-sm"
      >
        {related.map((r) => (
          <Link key={r.href} href={r.href} className="hover:text-ink underline">
            {r.label}
          </Link>
        ))}
      </nav>
    </main>
  )
}

export function seoMetadata({
  path,
  title,
  description,
  keywords,
}: {
  path: string
  title: string
  description: string
  keywords: string[]
}) {
  const url = `https://holdem.iamzub.in${path}`
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: '/og.png',
          width: 1280,
          height: 640,
          alt: 'Holdem, a drag-and-drop file shelf for Windows',
        },
      ],
      type: 'article' as const,
    },
    twitter: {
      card: 'summary_large_image' as const,
      site: '@iamzub_in',
      creator: '@iamzub_in',
      title,
      description,
      images: ['/og.png'],
    },
  }
}
