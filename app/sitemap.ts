import type { MetadataRoute } from 'next'
import { getContent } from '@/cms/store'
import { getCatalog } from '@/lib/catalog'
import { posts } from '@/lib/posts'

export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getContent().site.url.replace(/\/$/, '')
  const pages = ['', '/about', '/services', '/divisions', '/store', '/blog', '/contact', '/quote', '/privacy', '/terms']
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...getCatalog().products.map((p) => ({ url: `${base}/store/${p.slug}`, lastModified: new Date() })),
    ...posts().map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date() })),
  ]
}
