import type { MetadataRoute } from 'next'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }, sitemap: `${getContent().site.url.replace(/\/$/, '')}/sitemap.xml` }
}
