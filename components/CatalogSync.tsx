'use client'
import { useRef } from 'react'
import { applyCatalog, type CatalogData } from '@/lib/products'
import { applySite, type SiteData } from '@/lib/brand'

// Loads the catalog and site details edited in the admin page into the
// browser copy of lib/products.ts and lib/brand.ts, before anything renders.
export default function CatalogSync({ catalog, site, children }: { catalog: CatalogData; site: SiteData; children: React.ReactNode }) {
  const done = useRef(false)
  if (!done.current) { applyCatalog(catalog); applySite(site); done.current = true }
  return <>{children}</>
}
