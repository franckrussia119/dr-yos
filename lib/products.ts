// Live product catalog. It starts with the defaults of lib/catalog-data.ts and
// is replaced, on the server and in the browser, by the catalog edited in the
// admin page (see applyCatalog, called by app/(site)/layout.tsx).
import { PRODUCTS as DEFAULT_PRODUCTS, CATEGORIES as DEFAULT_CATEGORIES, EXCHANGE_RATE_XAF_PER_USD, type Product, type CategoryId } from './catalog-data'

export type { Product, CategoryId }
export type Category = { id: CategoryId; label: string; tagline: string; image: string; subcategories: string[] }

export const PRODUCTS: Product[] = [...DEFAULT_PRODUCTS]
export const CATEGORIES: Category[] = [...DEFAULT_CATEGORIES]
export const CATALOG_CONFIG = { rate: EXCHANGE_RATE_XAF_PER_USD, showUsd: true }

export type CatalogData = { products: Product[]; categories: Category[]; rate: number; showUsd: boolean }

export function applyCatalog(d: CatalogData) {
  PRODUCTS.splice(0, PRODUCTS.length, ...d.products)
  CATEGORIES.splice(0, CATEGORIES.length, ...d.categories)
  CATALOG_CONFIG.rate = d.rate
  CATALOG_CONFIG.showUsd = d.showUsd
}

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getRelatedProducts(product: Product, limit = 4) {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit)
}
