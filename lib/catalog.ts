import 'server-only'
import { getContent } from '@/cms/store'
import type { CatalogData, Category, Product, CategoryId } from './products'

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const num = (s: string) => { const n = Number(String(s).replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0 }
const yes = (s: string) => /^(y|yes|oui|true|1|x)$/i.test(String(s).trim())

// Turns the catalog edited in the admin page into the shape the store uses.
export function getCatalog(): CatalogData {
  const c = getContent().catalog
  const categories: Category[] = c.categories.filter((x) => x.label).map((x) => ({
    id: (slugify(x.id || x.label) || 'other') as CategoryId, label: x.label, tagline: x.tagline, image: x.image.src, subcategories: x.subcategories.filter(Boolean),
  }))
  const seen = new Set<string>()
  const products: Product[] = c.products.filter((p) => p.name).map((p, i) => {
    let slug = slugify(p.slug || p.name) || `product-${i + 1}`
    while (seen.has(slug)) slug += '-2'
    seen.add(slug)
    const category = (slugify(p.category) || 'other') as CategoryId
    const sale = num(p.salePrice)
    return {
      id: `p-${i}-${slug}`, slug, category, subcategory: p.subcategory, name: p.name,
      priceXAF: num(p.price), salePriceXAF: sale > 0 ? sale : undefined, unit: p.unit, image: p.image.src,
      description: p.description, longDescription: p.longDescription || undefined, badge: p.badge || undefined,
      type: category === 'programs' || p.includes.filter(Boolean).length > 0 ? 'program' : 'product',
      includes: p.includes.filter(Boolean), isNew: yes(p.isNew), isFeatured: yes(p.featured), inStock: yes(p.inStock),
    }
  })
  return { products, categories, rate: num(c.exchangeRate), showUsd: yes(c.showUsd) }
}
