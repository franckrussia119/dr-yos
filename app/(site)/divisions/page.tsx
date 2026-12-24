import Link from 'next/link'
import type { Metadata } from 'next'
import { CheckCircle2 } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import Icon from '@/components/Icon'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { divisions, home } = getContent()
  return { title: home.divisionsTitle, description: divisions.intro }
}

const H = { fontFamily: 'Montserrat, sans-serif' }
const COLORS = ['#2ecc71', '#3498db', '#f39c12', '#e74c3c', '#9b59b6']

export default function Divisions() {
  const { divisions: d, home } = getContent()
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '380px', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#061020' }}>
        {d.headerImage.src && <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${d.headerImage.src})`, backgroundSize: 'cover', backgroundPosition: d.headerImage.pos || 'center' }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,16,32,0.85)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span className="section-tag">{d.tag}</span>
          <h1 style={{ ...H, fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15, marginBottom: '1rem' }}>{home.divisionsTitle}</h1>
          {d.intro && <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', lineHeight: 1.7 }}>{d.intro}</p>}
        </SectionReveal>
      </div>

      {d.items.map((x, i) => {
        const color = COLORS[i % COLORS.length]
        const flip = i % 2 === 1
        return (
          <section key={i} style={{ padding: '6rem 5%', background: flip ? '#f8fafc' : 'white' }}>
            <div className="division-row" style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '4rem', alignItems: 'center' }}>
              <SectionReveal className="img-zoom" style={{ borderRadius: 16, overflow: 'hidden', order: flip ? 2 : 0, background: '#0c1b33' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {x.image.src && <img src={x.image.src} alt={x.image.alt || x.title} style={{ width: '100%', height: 420, objectFit: 'cover', objectPosition: x.image.pos || 'center' }} />}
              </SectionReveal>
              <SectionReveal delay={0.1}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: color + '1f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={x.icon} size={22} color={color} /></div>
                  <span className="section-tag" style={{ margin: 0 }}>Division {i + 1}</span>
                </div>
                <h2 style={{ ...H, fontWeight: 800, fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', color: '#061020', marginBottom: '1.25rem', lineHeight: 1.2 }}>{x.title}</h2>
                <p style={{ color: '#5b6474', lineHeight: 1.85, marginBottom: '1.75rem', fontSize: '0.96rem' }}>{x.long || x.desc}</p>
                {x.points.filter(Boolean).length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.7rem 1rem', marginBottom: '2rem' }}>
                    {x.points.filter(Boolean).map((p, j) => (
                      <div key={j} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                        <CheckCircle2 size={17} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span style={{ color: '#334155', fontSize: '0.9rem', fontWeight: 600 }}>{p}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <Link href="/store" className="cta-btn">Visit the Store</Link>
                  <Link href="/quote" style={{ border: '2px solid #061020', color: '#061020', padding: '0.75rem 1.6rem', borderRadius: 999, ...H, fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Request a Quote</Link>
                </div>
              </SectionReveal>
            </div>
          </section>
        )
      })}
    </>
  )
}
