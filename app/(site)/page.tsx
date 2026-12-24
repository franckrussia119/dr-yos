import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Icon from '@/components/Icon'
import HeroSlider, { type Slide } from '@/components/HeroSlider'
import SectionReveal from '@/components/SectionReveal'
import StatCounter from '@/components/StatCounter'
import CertBadges from '@/components/CertBadges'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import Newsletter from '@/components/Newsletter'
import FeaturedTabs from './_components/featured-tabs'
import { getContent } from '@/cms/store'
import { getCatalog } from '@/lib/catalog'
import { posts } from '@/lib/posts'

const COLORS = ['#2ecc71', '#3498db', '#f39c12', '#e74c3c', '#9b59b6']

export default function Home() {
  const { home: h, divisions: dv } = getContent()
  const CATEGORIES = getCatalog().categories
  const BLOG_POSTS = posts()
  const slides: Slide[] = h.slides.map((x) => ({ img: x.image.src, tag: x.tag, title: x.title, highlight: x.highlight, sub: x.text, cta1: x.button1, cta1href: x.link1 || '/store', cta2: x.button2, cta2href: x.link2 || '/contact' }))
  const divisions = dv.items.map((d, i) => ({ icon: d.icon, title: d.title, desc: d.desc, img: d.image.src, color: COLORS[i % COLORS.length] }))
  return (
    <>
      {slides.length > 0 && <HeroSlider slides={slides} />}

      {h.stats.length > 0 && (
        <section style={{ background: '#061020', padding: '3rem 5%' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem' }}>
            {h.stats.map((x, i) => <StatCounter key={i} text={x.value} label={x.label} />)}
          </div>
        </section>
      )}

      {h.certifications.filter(Boolean).length > 0 && (
        <section style={{ padding: '2.5rem 5%', background: 'white', borderBottom: '1px solid var(--border)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}><CertBadges items={h.certifications} /></div>
        </section>
      )}

      {/* SHOP BY CATEGORY */}
      <section style={{ padding: '6rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-tag">{h.categoriesTag}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'var(--text)' }}>{h.categoriesTitle}</h2>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {CATEGORIES.map((cat, i) => (
              <SectionReveal key={cat.id} delay={i * 0.06}>
                <Link href={`/store?category=${cat.id}`} className="hover-lift img-zoom" style={{ display: 'block', position: 'relative', borderRadius: 14, overflow: 'hidden', height: 240 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {cat.image && <img src={cat.image} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,16,32,0.9) 0%, rgba(6,16,32,0.15) 65%)' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'white', marginBottom: '0.5rem' }}>{cat.label}</h3>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 700 }}>
                      Explore Collection <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL BANNER 1 */}
      {h.promo.title && <section style={{ padding: '6rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '3rem', alignItems: 'center' }}>
          <SectionReveal className="img-zoom" style={{ borderRadius: 16, overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {h.promo.image.src && <img src={h.promo.image.src} alt={h.promo.image.alt || ''} style={{ width: '100%', height: 420, objectFit: 'cover', objectPosition: h.promo.image.pos || 'center' }} />}
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <span className="section-tag">{h.promo.tag}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--text)', marginBottom: '1.25rem', lineHeight: 1.25 }}>{h.promo.title}</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>{h.promo.text}</p>
            {h.promo.button && <Link href={h.promo.link || '/store'} className="cta-btn">{h.promo.button}</Link>}
          </SectionReveal>
        </div>
      </section>}

      {/* FEATURED PRODUCTS (TABBED) */}
      <FeaturedTabs tag={h.featuredTag} title={h.featuredTitle} />

      {/* EDITORIAL SECTION */}
      {h.editorial.title && <section style={{ position: 'relative', minHeight: 560, background: '#061020', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {h.editorial.image.src && <img src={h.editorial.image.src} alt={h.editorial.image.alt || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: h.editorial.image.pos || 'center' }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(6,16,32,0.92) 0%, rgba(6,16,32,0.55) 55%, rgba(6,16,32,0.25) 100%)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, maxWidth: 560, padding: '0 5%' }}>
 <span className="section-tag">{h.editorial.tag}</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'white', marginBottom: '1.25rem', lineHeight: 1.2 }}>{h.editorial.title}</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>{h.editorial.text}</p>
          <Link href={h.editorial.link || '/store'} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary)', color: 'white', padding: '0.9rem 2rem', borderRadius: 999, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {h.editorial.button} <ArrowRight size={16} />
          </Link>
        </SectionReveal>
      </section>}

      {/* 5 DIVISIONS */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">{h.divisionsTag}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'var(--text)', marginBottom: '1rem' }}>{h.divisionsTitle}</h2>
            <p style={{ color: 'var(--muted)', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>{h.divisionsText}</p>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.5rem' }}>
            {divisions.map((d, i) => (
              <SectionReveal key={i} delay={i * 0.06} className="hover-lift img-zoom" style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', height: '360px' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {d.img && <img src={d.img} alt={d.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,16,32,0.97) 0%, rgba(6,16,32,0.5) 60%, rgba(6,16,32,0.1) 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem' }}>
                  <div style={{ width: 48, height: 48, background: d.color + '25', border: `1px solid ${d.color}60`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                    <Icon name={d.icon} size={22} color={d.color} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'white', marginBottom: '0.5rem' }}>{d.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', lineHeight: 1.6 }}>{d.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST FEATURES */}
      <section style={{ padding: '6rem 5%', background: '#061020' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-tag">{h.whyTag}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'white' }}>{h.whyTitle}</h2>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
            {h.why.map((w, i) => (
              <SectionReveal key={i} delay={i * 0.06} className="hover-lift" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(46,204,113,0.12)', padding: '2rem', borderRadius: '12px' }}>
                <div style={{ width: 52, height: 52, borderRadius: '12px', background: 'rgba(46,204,113,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Icon name={w.icon} size={24} color="var(--primary)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'white', marginBottom: '0.75rem' }}>{w.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', lineHeight: 1.7 }}>{w.desc}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL BANNER 2 — full width */}
      {h.promo2.title && <section style={{ position: 'relative', padding: '6rem 5%', background: '#061020', textAlign: 'center', overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {h.promo2.image.src && <img src={h.promo2.image.src} alt={h.promo2.image.alt || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: h.promo2.image.pos || 'center' }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,16,32,0.82)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
          <span className="section-tag">{h.promo2.tag}</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', color: 'white', marginBottom: '1.25rem' }}>{h.promo2.title}</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>{h.promo2.text}</p>
          {h.promo2.button && <Link href={h.promo2.link || '/store'} className="cta-btn">{h.promo2.button}</Link>}
        </SectionReveal>
      </section>}

      {/* TESTIMONIALS */}
      {h.testimonials.filter((t) => t.text).length > 0 && <section style={{ padding: '7rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">{h.testimonialsTag}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--text)' }}>{h.testimonialsTitle}</h2>
          </SectionReveal>
          <TestimonialsCarousel items={h.testimonials} />
        </div>
      </section>}

      {/* LATEST ARTICLES */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <SectionReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">{h.blogTag}</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--text)' }}>{h.blogTitle}</h2>
          </SectionReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
            {BLOG_POSTS.slice(0, 3).map((post, i) => (
              <SectionReveal key={post.slug} delay={i * 0.08} className="hover-lift img-zoom" style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
                <Link href={`/blog/${post.slug}`}>
                  <div style={{ height: 180 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {post.image.src && <img src={post.image.src} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: post.image.pos || 'center' }} />}
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <p style={{ color: 'var(--primary-dark)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{post.category} &middot; {post.date}</p>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '0.6rem', lineHeight: 1.4 }}>{post.title}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>{post.excerpt}</p>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER / FINAL CTA */}
      <section style={{ padding: '6rem 5%', background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', textAlign: 'center' }}>
        <SectionReveal style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'white', marginBottom: '0.75rem' }}>{h.newsletterTitle}</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2rem' }}>{h.newsletterText}</p>
          <Newsletter />
        </SectionReveal>
      </section>
    </>
  )
}
