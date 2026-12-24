'use client'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ShoppingCart, Heart, ArrowRight } from 'lucide-react'
import type { Product } from '@/lib/products'
import { formatXAF, formatUSD } from '@/lib/currency'
import { useCart } from './CartContext'
import { useWishlist } from './WishlistContext'

export default function QuickViewModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addItem } = useCart()
  const { toggle, isSaved } = useWishlist()

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(6,16,32,0.65)', zIndex: 2100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{ background: 'white', borderRadius: 20, maxWidth: 800, width: '100%', maxHeight: '85vh', overflow: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', position: 'relative' }}
              className="quick-view-grid"
            >
              <button aria-label="Close" onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 1, width: 36, height: 36, borderRadius: '50%', background: 'white', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={18} />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 320 }} />
              <div style={{ padding: '2.5rem 2rem' }}>
                {product.badge && <span style={{ background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)', display: 'inline-block', marginBottom: '1rem' }}>{product.badge}</span>}
                <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.75rem', lineHeight: 1.3 }}>{product.name}</h2>
                <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.5rem' }}>{product.longDescription || product.description}</p>
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--text)' }}>{formatXAF(product.salePriceXAF ?? product.priceXAF)}</p>
                  <p style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{[formatUSD(product.salePriceXAF ?? product.priceXAF), product.unit].filter(Boolean).join(' · ')}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <button onClick={() => { addItem(product); onClose() }} className="cta-btn" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: 'none' }}>
                    <ShoppingCart size={16} /> Add to Cart
                  </button>
                  <button aria-label="Toggle wishlist" onClick={() => toggle(product)} style={{ width: 46, height: 46, borderRadius: 999, border: '1px solid var(--border)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                    <Heart size={18} color={isSaved(product.id) ? '#e74c3c' : '#64748b'} fill={isSaved(product.id) ? '#e74c3c' : 'none'} />
                  </button>
                </div>
                <Link href={`/store/${product.slug}`} onClick={onClose} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-dark)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.82rem' }}>
                  View full details <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
