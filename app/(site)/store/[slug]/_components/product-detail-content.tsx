'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Heart, CheckCircle2, Minus, Plus, Truck, ShieldCheck, RotateCcw } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import ProductCard from '@/components/ProductCard'
import QuickViewModal from '@/components/QuickViewModal'
import { formatXAF, formatUSD } from '@/lib/currency'
import { useCart } from '@/components/CartContext'
import { useWishlist } from '@/components/WishlistContext'
import type { Product } from '@/lib/products'

const TABS = ['Description', 'Shipping Information'] as const

export default function ProductDetailContent({ product, related }: { product: Product; related: Product[] }) {
  const { addItem } = useCart()
  const { toggle, isSaved } = useWishlist()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [tab, setTab] = useState<typeof TABS[number]>('Description')
  const [quickView, setQuickView] = useState<Product | null>(null)
  const displayPrice = product.salePriceXAF ?? product.priceXAF

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <>
      <section style={{ padding: '3rem 5% 5rem', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
          <SectionReveal>
            <div style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--surface)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} style={{ width: '100%', height: 480, objectFit: 'cover' }} />
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            {product.badge && <span style={{ background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)', display: 'inline-block', marginBottom: '1rem' }}>{product.badge}</span>}
            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', color: 'var(--text)', marginBottom: '1rem', lineHeight: 1.3 }}>{product.name}</h1>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.4rem' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--text)' }}>{formatXAF(displayPrice)}</p>
              {product.salePriceXAF && <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1.1rem', color: '#94a3b8', textDecoration: 'line-through' }}>{formatXAF(product.priceXAF)}</p>}
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{[formatUSD(displayPrice), product.unit].filter(Boolean).join(' · ')}</p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '2rem' }}>{product.description}</p>

            {product.includes && (
              <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {product.includes.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={15} color="var(--primary)" />
                    <p style={{ color: 'var(--text)', fontSize: '0.85rem' }}>{item}</p>
                  </div>
                ))}
              </div>
            )}

            {product.type === 'product' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border)', borderRadius: 999, padding: '0.3rem', width: 'fit-content', marginBottom: '1.5rem' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Minus size={14} /></button>
                <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Plus size={14} /></button>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
              <button onClick={handleAdd} className="cta-btn" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: 'none' }}>
                {added ? <><CheckCircle2 size={16} /> Added to Cart</> : <><ShoppingCart size={16} /> {product.type === 'program' ? 'Book This Program' : 'Add to Cart'}</>}
              </button>
              <button aria-label="Toggle wishlist" onClick={() => toggle(product)} style={{ width: 48, height: 48, borderRadius: 999, border: '1px solid var(--border)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                <Heart size={18} color={isSaved(product.id) ? '#e74c3c' : '#64748b'} fill={isSaved(product.id) ? '#e74c3c' : 'none'} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
              {[[ShieldCheck, 'Pharmacist Verified'], [Truck, 'Fast Delivery'], [RotateCcw, 'Easy Order Changes']].map(([Icon, label]: any, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <Icon size={20} color="var(--primary)" style={{ margin: '0 auto 0.5rem', display: 'block' }} />
                  <p style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 600 }}>{label}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>

        <SectionReveal style={{ maxWidth: '1280px', margin: '4rem auto 0' }}>
          <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem' }}>
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.75rem 0', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: tab === t ? 'var(--primary-dark)' : 'var(--muted)', borderBottom: tab === t ? '2px solid var(--primary)' : '2px solid transparent' }}>
                {t}
              </button>
            ))}
          </div>
          <div style={{ maxWidth: 720 }}>
            {tab === 'Description' ? (
              <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '0.92rem' }}>{product.longDescription || product.description}</p>
            ) : (
              <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '0.92rem' }}>Standard delivery within 24–48 hours in major cities, and 3–5 business days nationwide. Cold-chain handling is used for temperature-sensitive products where required. Delivery details and any applicable fees are confirmed with you directly when your order request is processed.</p>
            )}
          </div>
        </SectionReveal>
      </section>

      {related.length > 0 && (
        <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--text)', marginBottom: '2rem' }}>Related Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {related.map((p) => <ProductCard key={p.id} product={p} onQuickView={setQuickView} />)}
            </div>
          </div>
        </section>
      )}
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  )
}
