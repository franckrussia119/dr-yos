'use client'
import { ShieldCheck } from 'lucide-react'
import SectionReveal from './SectionReveal'

export default function CertBadges({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const BADGES = items.filter(Boolean).map((label) => ({ icon: ShieldCheck, label }))
  if (!BADGES.length) return null
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
      {BADGES.map((b, i) => (
        <SectionReveal key={i} delay={i * 0.06}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            background: dark ? 'rgba(255,255,255,0.05)' : 'white',
            border: dark ? '1px solid rgba(46,204,113,0.25)' : '1px solid #e2f5e9',
            padding: '0.75rem 1.25rem', borderRadius: '999px',
            boxShadow: dark ? 'none' : '0 2px 12px rgba(0,0,0,0.04)',
          }}>
            <b.icon size={16} color="#2ecc71" />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.75rem', color: dark ? 'rgba(255,255,255,0.85)' : '#061020', whiteSpace: 'nowrap' }}>{b.label}</span>
          </div>
        </SectionReveal>
      ))}
    </div>
  )
}
