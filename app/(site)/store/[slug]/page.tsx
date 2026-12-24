import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ChevronRight } from 'lucide-react'
import { getProductBySlug, getRelatedProducts } from '@/lib/products'
import { getCatalog } from '@/lib/catalog'
import { applyCatalog } from '@/lib/products'
import ProductDetailContent from './_components/product-detail-content'

type P = { params: { slug: string } | Promise<{ slug: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  applyCatalog(getCatalog())
  const product = getProductBySlug(slug)
  return { title: product ? product.name : 'Product Not Found', description: product?.description }
}

export default async function ProductPage({ params }: P) {
  const { slug } = await params
  applyCatalog(getCatalog())
  const product = getProductBySlug(slug)
  if (!product) return notFound()
  const related = getRelatedProducts(product)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'XAF',
      price: product.salePriceXAF ?? product.priceXAF,
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ paddingTop: '106px', background: 'white', padding: '2rem 5%', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--muted)', fontSize: '0.82rem' }}>
          <Link href="/">Home</Link><ChevronRight size={13} />
          <Link href="/store">Shop</Link><ChevronRight size={13} />
          <Link href={`/store?category=${product.category}`}>{product.subcategory}</Link><ChevronRight size={13} />
          <span style={{ color: 'var(--text)' }}>{product.name}</span>
        </div>
      </div>
      <ProductDetailContent product={product} related={related} />
    </>
  )
}
