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
    '/vs/dropit',
    '/drag-and-drop-shelf-windows',
    '/guides',
    '/guides/apps-for-moving-files-windows',
    '/guides/move-files-between-windows',
    '/guides/collect-files-from-several-folders',
    '/guides/attach-files-from-different-folders',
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
