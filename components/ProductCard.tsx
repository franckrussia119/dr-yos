'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, CheckCircle2, Heart, Eye } from 'lucide-react'
import type { Product } from '@/lib/products'
import { formatXAF, formatUSD } from '@/lib/currency'
import { useCart } from './CartContext'
import { useWishlist } from './WishlistContext'

export default function ProductCard({ product, onQuickView }: { product: Product; onQuickView?: (p: Product) => void }) {
  const { addItem } = useCart()
  const { toggle, isSaved } = useWishlist()
  const [added, setAdded] = useState(false)
  const saved = isSaved(product.id)
  const displayPrice = product.salePriceXAF ?? product.priceXAF

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="hover-lift product-card" style={{ background: 'white', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <Link href={`/store/${product.slug}`} className="img-zoom" style={{ position: 'relative', height: 200, display: 'block' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {product.isNew && <span style={{ background: 'var(--secondary)', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '0.22rem 0.65rem', borderRadius: 999, fontFamily: 'var(--font-heading)' }}>New</span>}
          {product.salePriceXAF && <span style={{ background: '#e74c3c', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '0.22rem 0.65rem', borderRadius: 999, fontFamily: 'var(--font-heading)' }}>Sale</span>}
          {product.badge && !product.salePriceXAF && <span style={{ background: 'var(--primary)', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '0.22rem 0.65rem', borderRadius: 999, fontFamily: 'var(--font-heading)' }}>{product.badge}</span>}
        </div>
        <div className="card-actions" style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <button
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            onClick={(e) => { e.preventDefault(); toggle(product) }}
            style={{ width: 34, height: 34, borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
          >
            <Heart size={15} color={saved ? '#e74c3c' : '#64748b'} fill={saved ? '#e74c3c' : 'none'} />
          </button>
          {onQuickView && (
            <button
              aria-label="Quick view"
              onClick={(e) => { e.preventDefault(); onQuickView(product) }}
              style={{ width: 34, height: 34, borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
            >
              <Eye size={15} color="#64748b" />
            </button>
          )}
        </div>
      </Link>
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Link href={`/store/${product.slug}`}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.92rem', color: 'var(--text)', marginBottom: '0.4rem', lineHeight: 1.35 }}>{product.name}</h3>
        </Link>
        <p style={{ color: 'var(--muted)', fontSize: '0.8rem', lineHeight: 1.6, marginBottom: '1rem', flex: 1 }}>{product.description}</p>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.05rem', color: 'var(--text)' }}>{formatXAF(displayPrice)}</p>
              {product.salePriceXAF && <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.82rem', color: '#94a3b8', textDecoration: 'line-through' }}>{formatXAF(product.priceXAF)}</p>}
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.72rem' }}>{[formatUSD(displayPrice), product.unit].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        <button onClick={handleAdd} style={{ background: added ? 'var(--primary-dark)' : 'var(--primary)', color: 'white', border: 'none', padding: '0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', transition: 'background 0.2s' }}>
          {added ? <><CheckCircle2 size={16} /> Added</> : <><ShoppingCart size={16} /> Add to Cart</>}
        </button>
      </div>
    </div>
  )
}
