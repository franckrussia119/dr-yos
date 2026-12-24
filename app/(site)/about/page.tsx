import Link from 'next/link'
import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import StatCounter from '@/components/StatCounter'
import Icon from '@/components/Icon'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  return { title: 'About Us', description: getContent().about.paragraphs[0]?.slice(0, 160) }
}

const H = { fontFamily: 'Montserrat, sans-serif' }

export default function About() {
  const { about: a, home, site } = getContent()
  const photos = a.gallery.filter((g) => g.src)
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '380px', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#061020' }}>
        {a.headerImage.src && <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${a.headerImage.src})`, backgroundSize: 'cover', backgroundPosition: a.headerImage.pos || 'center' }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,16,32,0.85)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span className="section-tag">Who We Are</span>
          <h1 style={{ ...H, fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>About {site.name}</h1>
        </SectionReveal>
      </div>

      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '5rem', alignItems: 'center' }}>
          <SectionReveal>
            <span className="section-tag">{a.tag}</span>
            <h2 style={{ ...H, fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#061020', marginBottom: '1.5rem', lineHeight: 1.2 }}>{a.title}</h2>
            <div style={{ width: '50px', height: '4px', background: '#2ecc71', marginBottom: '1.75rem', borderRadius: '2px' }} />
            {a.paragraphs.filter(Boolean).map((p, i) => <p key={i} style={{ color: '#5b6474', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>{p}</p>)}
            <Link href="/divisions" className="cta-btn" style={{ marginTop: '0.75rem', display: 'inline-block' }}>Our Divisions</Link>
          </SectionReveal>
          {photos.length > 0 && (
            <SectionReveal delay={0.1} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {photos.slice(0, 4).map((g, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={g.src} alt={g.alt || ''} style={{ width: '100%', height: '220px', objectFit: 'cover', objectPosition: g.pos || 'center', borderRadius: '8px', marginTop: i === 1 ? '2rem' : i === 2 ? '-2rem' : 0 }} />
              ))}
            </SectionReveal>
          )}
        </div>
      </section>

      {home.stats.length > 0 && (
        <section style={{ padding: '5rem 5%', background: 'linear-gradient(135deg, #2ecc71, #16a34a)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
            {home.stats.map((s, i) => <StatCounter key={i} text={s.value} label={s.label} />)}
          </div>
        </section>
      )}

      {a.values.length > 0 && (
        <section style={{ padding: '7rem 5%', background: '#f8fafc' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-tag">{a.valuesTag}</span>
              <h2 style={{ ...H, fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#061020' }}>{a.valuesTitle}</h2>
            </SectionReveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
              {a.values.map((v, i) => (
                <SectionReveal key={i} delay={i * 0.08} className="hover-lift" style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', border: '1px solid #e8f5e9', textAlign: 'center' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '16px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}><Icon name={v.icon} size={28} color="#16a34a" /></div>
                  <h3 style={{ ...H, fontWeight: 700, fontSize: '1.1rem', color: '#061020', marginBottom: '0.75rem' }}>{v.title}</h3>
                  <p style={{ color: '#5b6474', fontSize: '0.88rem', lineHeight: 1.7 }}>{v.desc}</p>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
