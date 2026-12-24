'use client'
import { useState } from 'react'
import { Stethoscope, CheckCircle2 } from 'lucide-react'
import type { Product } from '@/lib/products'
import { formatXAF, formatUSD } from '@/lib/currency'
import { useCart } from './CartContext'

export default function ProgramCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const handleAdd = () => { addItem(product); setAdded(true); setTimeout(() => setAdded(false), 1500) }

  return (
    <div className="hover-lift program-card" style={{ background: 'var(--secondary)', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(46,204,113,0.15)', display: 'grid', gridTemplateColumns: '200px 1fr' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ padding: '1.75rem' }}>
        {product.badge && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.35)', color: 'var(--primary)', fontSize: '0.68rem', fontFamily: 'var(--font-heading)', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, marginBottom: '0.75rem' }}>
            <Stethoscope size={11} /> {product.badge}
          </span>
        )}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>{product.name}</h3>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>{product.description}</p>
        {product.includes && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
            {product.includes.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={13} color="var(--primary)" />
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem' }}>{item}</p>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--primary)' }}>{formatXAF(product.priceXAF)}</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem' }}>{[formatUSD(product.priceXAF), product.unit].filter(Boolean).join(' · ')}</p>
          </div>
          <button onClick={handleAdd} style={{ background: added ? 'var(--primary-dark)' : 'var(--primary)', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: 999, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            {added ? <><CheckCircle2 size={16} /> Added</> : 'Book This Program'}
          </button>
        </div>
      </div>
    </div>
  )
}
