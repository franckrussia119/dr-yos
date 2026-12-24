import { BRAND } from '@/lib/brand'
import { Mail, Phone } from 'lucide-react'

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" style={{ padding: '0.5rem 5%', fontSize: '0.75rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, letterSpacing: '0.03em' }}>{BRAND.announcement}</p>
        <div className="announcement-contact" style={{ display: 'flex', gap: '1.25rem' }}>
          <a href={`tel:${BRAND.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.75)' }}><Phone size={12} />{BRAND.phone}</a>
          <a href={`mailto:${BRAND.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'rgba(255,255,255,0.75)' }}><Mail size={12} />{BRAND.email}</a>
        </div>
      </div>
    </div>
  )
}
