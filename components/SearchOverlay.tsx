'use client'
import { useState, useMemo, useEffect, useRef } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Search as SearchIcon } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '@/lib/products'
import { formatXAF } from '@/lib/currency'

const POPULAR_SEARCHES = ['Multivitamins', 'Whey Protein', 'Pain Relief', 'Nutrition Program', 'Energy Boost']

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
    else setQuery('')
  }, [open])

  const results = useMemo(() => {
    if (query.trim().length < 2) return []
    const q = query.toLowerCase()
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q)).slice(0, 8)
  }, [query])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, background: 'rgba(6,16,32,0.75)', zIndex: 2200, backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'white', maxWidth: 720, margin: '8vh auto 0', borderRadius: 16, overflow: 'hidden', maxHeight: '78vh', display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <SearchIcon size={20} color="var(--muted)" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicines, supplements, programs..."
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1.05rem', fontFamily: 'var(--font-body)' }}
              />
              <button aria-label="Close search" onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}><X size={22} /></button>
            </div>
            <div style={{ overflowY: 'auto', padding: '1.5rem' }}>
              {query.trim().length < 2 ? (
                <>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '0.9rem' }}>Popular Searches</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
                    {POPULAR_SEARCHES.map((term) => (
                      <button key={term} onClick={() => setQuery(term)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 999, padding: '0.5rem 1rem', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--text)' }}>{term}</button>
                    ))}
                  </div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '0.9rem' }}>Shop by Category</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '0.75rem' }}>
                    {CATEGORIES.map((cat) => (
                      <Link key={cat.id} href={`/store?category=${cat.id}`} onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.6rem', borderRadius: 8, border: '1px solid var(--border)' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={cat.image} alt={cat.label} style={{ width: 32, height: 32, objectFit: 'cover', borderRadius: 6 }} />
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text)' }}>{cat.label}</span>
                      </Link>
                    ))}
                  </div>
                </>
              ) : results.length === 0 ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem 0' }}>No results for &ldquo;{query}&rdquo;. Try a different term.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {results.map((p) => (
                    <Link key={p.id} href={`/store/${p.slug}`} onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderRadius: 10 }} className="search-result-row">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text)' }}>{p.name}</p>
                        <p style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{p.subcategory}</p>
                      </div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary-dark)', flexShrink: 0 }}>{formatXAF(p.salePriceXAF ?? p.priceXAF)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
