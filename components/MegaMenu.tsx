'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '@/lib/products'

export default function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', borderTop: '3px solid var(--primary)', zIndex: 100 }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2.5rem 5%', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr) 1.2fr', gap: '2rem' }}>
        {CATEGORIES.slice(0, 4).map((cat) => (
          <div key={cat.id}>
            <Link href={`/store?category=${cat.id}`} onClick={onNavigate} style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.82rem', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '1rem' }}>
              {cat.label}
            </Link>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {cat.subcategories.map((sub) => (
                <Link key={sub} href={`/store?category=${cat.id}`} onClick={onNavigate} style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>
                  {sub}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', minHeight: 220 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&q=80" alt="Doctor-accompanied programs" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,16,32,0.9), rgba(6,16,32,0.2))' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem' }}>
            <p style={{ color: 'var(--primary)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Featured</p>
            <p style={{ color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.75rem' }}>Doctor-Accompanied Programs</p>
            <Link href="/store?category=programs" onClick={onNavigate} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'white', fontSize: '0.78rem', fontWeight: 700 }}>
              Explore <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
