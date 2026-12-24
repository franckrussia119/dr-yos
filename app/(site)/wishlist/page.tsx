'use client'
import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import ProductCard from '@/components/ProductCard'
import { useWishlist } from '@/components/WishlistContext'

export default function WishlistPage() {
  const { items } = useWishlist()

  return (
    <>
      <div style={{ paddingTop: '106px', background: 'linear-gradient(135deg, #061020, #0a2040)', padding: '6rem 5% 3rem' }}>
        <SectionReveal style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <span className="section-tag">Saved Items</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'white' }}>Your Wishlist</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: 'var(--surface)', minHeight: '40vh' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <Heart size={56} style={{ margin: '0 auto 1.5rem', display: 'block', opacity: 0.2 }} />
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--text)', marginBottom: '0.75rem' }}>Your wishlist is empty</h2>
              <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Save items you're interested in while browsing the store.</p>
              <Link href="/store" className="cta-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShoppingBag size={16} /> Browse the Store
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {items.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
