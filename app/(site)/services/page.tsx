import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import Icon from '@/components/Icon'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  return { title: 'Services', description: getContent().services.items.map((s) => s.title).join(', ') }
}

const H = { fontFamily: 'Montserrat, sans-serif' }

export default function Services() {
  const { services: s } = getContent()
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '380px', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#061020' }}>
        {s.headerImage.src && <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${s.headerImage.src})`, backgroundSize: 'cover', backgroundPosition: s.headerImage.pos || 'center' }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,16,32,0.85)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span className="section-tag">What We Offer</span>
          <h1 style={{ ...H, fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Our Services</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
          {s.items.map((x, i) => (
            <SectionReveal key={i} delay={i * 0.06} className="hover-lift img-zoom" style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', height: '340px', background: '#0c1b33' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {x.image.src && <img src={x.image.src} alt={x.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: x.image.pos || 'center' }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,16,32,0.97) 0%, rgba(6,16,32,0.5) 60%, rgba(6,16,32,0.1) 100%)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem' }}>
                <div style={{ width: 44, height: 44, background: 'rgba(46,204,113,0.2)', border: '1px solid rgba(46,204,113,0.4)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}><Icon name={x.icon} size={20} color="#2ecc71" /></div>
                <h3 style={{ ...H, fontWeight: 700, fontSize: '1.05rem', color: 'white', marginBottom: '0.5rem' }}>{x.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.84rem', lineHeight: 1.6, marginBottom: '1rem' }}>{x.desc}</p>
                {x.link && <Link href={x.link} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#2ecc71', ...H, fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Learn More <ArrowRight size={14} /></Link>}
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  )
}
