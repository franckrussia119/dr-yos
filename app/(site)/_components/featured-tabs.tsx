'use client'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import QuickViewModal from '@/components/QuickViewModal'
import SectionReveal from '@/components/SectionReveal'
import { PRODUCTS, type Product } from '@/lib/products'

const TABS = ['All', 'New', 'Featured', 'Sale'] as const

export default function FeaturedTabs({ tag, title }: { tag: string; title: string }) {
  const [tab, setTab] = useState<typeof TABS[number]>('Featured')
  const [quickView, setQuickView] = useState<Product | null>(null)

  const filtered = useMemo(() => {
    const nonPrograms = PRODUCTS.filter((p) => p.type === 'product')
    let list = nonPrograms
    if (tab === 'New') list = nonPrograms.filter((p) => p.isNew)
    if (tab === 'Featured') list = nonPrograms.filter((p) => p.isFeatured)
    if (tab === 'Sale') list = nonPrograms.filter((p) => p.salePriceXAF)
    return list.slice(0, 8)
  }, [tab])

  return (
    <section style={{ padding: '7rem 5%', background: 'var(--surface)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <SectionReveal style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="section-tag">{tag}</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'var(--text)' }}>{title}</h2>
        </SectionReveal>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {TABS.map((t) => (
            <button
              key={t} onClick={() => setTab(t)}
              style={{
                background: tab === t ? 'var(--primary)' : 'white', color: tab === t ? 'white' : 'var(--text)',
                border: '1px solid ' + (tab === t ? 'var(--primary)' : 'var(--border)'), padding: '0.55rem 1.5rem', borderRadius: 999,
                fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem 0' }}>No products in this selection yet.</p>
        ) : (
          <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {filtered.map((p) => <ProductCard key={p.id} product={p} onQuickView={setQuickView} />)}
          </motion.div>
        )}

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/store" className="cta-btn">View All Products</Link>
        </div>
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  )
}
