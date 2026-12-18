import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/download',
    '/vs',
    '/vs/dropshelf',
    '/vs/droppoint',
    '/vs/dropover',
    '/vs/yoink',
    '/vs/tokri',
    '/drag-and-drop-shelf-windows',
    '/guides',
    '/guides/move-files-between-windows',
    '/guides/collect-files-from-several-folders',
    '/guides/drag-outlook-emails-and-attachments',
    '/pricing',
    '/changelog',
    '/docs',
    '/privacy',
  ]

  return routes.map((route) => ({
    url: `${WEBSITE_URL}${route || '/'}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/vs/') ? 0.8 : 0.7,
  }))
}
