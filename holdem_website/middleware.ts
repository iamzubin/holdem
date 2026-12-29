import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'
import { crawlerName } from '@/lib/crawlers'

// Counts visits from AI crawlers: which one, and which page. Google
// Analytics and Vercel Analytics count with JavaScript, which crawlers don't
// run, so without this nobody can tell whether a crawler read llms.txt or
// which pages an assistant fetched for an answer.
//
// Each visit becomes one `ai_crawler_visit` event in PostHog. Nothing is
// sent unless POSTHOG_KEY is set in the environment (Vercel > Settings >
// Environment Variables), and nothing is ever sent for a person's visit.

const POSTHOG_HOST = process.env.POSTHOG_HOST || 'https://us.i.posthog.com'

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.POSTHOG_KEY
  const crawler = crawlerName(request.headers.get('user-agent') ?? '')
  if (key && crawler) {
    const body = JSON.stringify({
      api_key: key,
      event: 'ai_crawler_visit',
      // One id per crawler, so PostHog can count visits by crawler.
      distinct_id: `crawler:${crawler}`,
      properties: {
        crawler,
        path: request.nextUrl.pathname,
        $current_url: request.nextUrl.href,
        // A crawler is not a person: no profile for it.
        $process_person_profile: false,
      },
    })
    // After the response: a slow or failed count never delays the page.
    event.waitUntil(
      fetch(`${POSTHOG_HOST}/i/v0/e/`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body,
      }).catch(() => undefined),
    )
  }
  return NextResponse.next()
}

export const config = {
  matcher: [
    {
      // Pages and files a crawler may read, llms.txt and robots.txt too.
      // Not build output or pictures, and not update.json, which every
      // installed copy of Holdem fetches to look for an update.
      source: '/((?!_next/|assets/|favicon.ico|update.json).*)',
      // Only requests that name a crawler run this at all. Next.js reads
      // this at build time and takes plain text only, so the names are
      // written out. Keep them in step with AI_CRAWLERS in lib/crawlers.ts.
      has: [
        {
          type: 'header',
          key: 'user-agent',
          value:
            '.*(GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|anthropic-ai|PerplexityBot|Perplexity-User|meta-externalagent|Amazonbot|Bytespider|CCBot|DuckAssistBot|MistralAI-User|cohere-ai|bingbot).*',
        },
      ],
    },
  ],
}
