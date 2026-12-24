import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Calendar } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import { posts } from '@/lib/posts'

export const metadata: Metadata = { title: 'Health Articles - Dryoss Pharma' }

export default function Blog() {
  const BLOG_POSTS = posts()
  return (
    <>
      <div style={{ paddingTop: '106px', background: 'linear-gradient(135deg, #061020, #0a2040)', padding: '6rem 5% 3rem' }}>
        <SectionReveal style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <span className="section-tag">Health Articles</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'white' }}>Latest Articles</h1>
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {BLOG_POSTS.map((post, i) => (
            <SectionReveal key={post.slug} delay={i * 0.08} className="hover-lift img-zoom" style={{ background: 'white', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <Link href={`/blog/${post.slug}`}>
                <div style={{ height: 200, position: 'relative' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {post.image.src && <img src={post.image.src} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                  <span style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)' }}>{post.category}</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.6rem' }}>
                    <Calendar size={12} /> {post.date}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '0.6rem', lineHeight: 1.35 }}>{post.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>{post.excerpt}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-dark)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem' }}>Read More <ArrowRight size={14} /></span>
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  )
}
