import 'server-only'
import { getContent } from '@/cms/store'

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function posts() {
  return getContent().blog.posts.filter((p) => p.title).map((p) => ({ ...p, slug: slugify(p.slug || p.title) }))
}
