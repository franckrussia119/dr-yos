import Link from 'next/link'
import { Cross, Mail, Phone, Clock, Globe2, ArrowRight } from 'lucide-react'
import { BrandIcon, BRAND_LABELS } from './Brands'
import SectionReveal from './SectionReveal'
import Newsletter from './Newsletter'
import { CATEGORIES } from '@/lib/products'
import { BRAND } from '@/lib/brand'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--secondary)' }}>
      <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', padding: '4rem 5%', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 0%, transparent 50%)' }} />
        <SectionReveal style={{ position: 'relative' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'white', marginBottom: '0.75rem' }}>Your Health is Our Priority</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2rem' }}>Get a free consultation with our health experts today.</p>
          <Link href="/quote" style={{ background: 'white', color: 'var(--primary-dark)', padding: '1rem 3rem', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '999px' }}>
            Contact Us Now <ArrowRight size={16} />
          </Link>
        </SectionReveal>
      </div>
      <div style={{ padding: '4rem 5% 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Cross size={18} color="white" strokeWidth={2.5} />
              </div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1rem', color: 'white' }}>{BRAND.name.toUpperCase()}</p>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{BRAND.description}</p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {(['facebook', 'instagram', 'linkedin', 'x', 'youtube'] as const).filter((k) => BRAND.social[k]).map((k) => (
                <a key={k} href={BRAND.social[k]} target="_blank" rel="noopener noreferrer" aria-label={BRAND_LABELS[k]} style={{ color: 'rgba(255,255,255,0.6)' }}><BrandIcon name={k} size={17} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/divisions', 'Our Divisions'], ['/blog', 'Health Articles'], ['/contact', 'Contact']].map(([h, l]) => (
              <Link key={h} href={h} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 2.2 }}>{l}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Shop Categories</h4>
            {CATEGORIES.map((cat) => (
              <Link key={cat.id} href={`/store?category=${cat.id}`} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 2.2 }}>{cat.label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Customer Service</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
              {[[Mail, BRAND.email], [Phone, BRAND.phone], [Clock, BRAND.hours], [Globe2, BRAND.locations]].filter(([, v]) => v).map(([Icon, val]: any, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Icon size={14} color="var(--primary)" />
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Stay in the Know</h4>
          <Newsletter />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>&copy; {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
