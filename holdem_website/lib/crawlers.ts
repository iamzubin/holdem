// AI crawlers and answer-engine fetchers, by the name each sends in its
// User-Agent. Bingbot is here too: ChatGPT's search draws on Bing's index.
// Google-Extended and Applebot-Extended are robots.txt names only; those
// companies crawl as Googlebot and Applebot.
export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'meta-externalagent',
  'Amazonbot',
  'Bytespider',
  'CCBot',
  'DuckAssistBot',
  'MistralAI-User',
  'cohere-ai',
  'bingbot',
] as const

/** The crawler a User-Agent names, or null for everything else. */
export function crawlerName(userAgent: string): string | null {
  const lower = userAgent.toLowerCase()
  return AI_CRAWLERS.find((name) => lower.includes(name.toLowerCase())) ?? null
}
