import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, Calendar } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import { posts } from '@/lib/posts'

type P = { params: { slug: string } | Promise<{ slug: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  const post = posts().find((p) => p.slug === slug)
  return { title: post ? post.title : 'Article Not Found', description: post?.excerpt }
}

export default async function BlogPost({ params }: P) {
  const { slug } = await params
  const post = posts().find((p) => p.slug === slug)
  if (!post) return notFound()

  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: 340, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: post.image.src ? `url(${post.image.src})` : undefined, backgroundColor: '#061020', backgroundSize: 'cover', backgroundPosition: post.image.pos || 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,16,32,0.75)' }} />
        <SectionReveal style={{ position: 'relative', zIndex: 1, padding: '3rem 5%', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            <ArrowLeft size={15} /> Back to Articles
          </Link>
          <span style={{ background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: 999, fontFamily: 'var(--font-heading)', display: 'inline-block', marginBottom: '1rem' }}>{post.category}</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', color: 'white', lineHeight: 1.25, marginBottom: '1rem' }}>{post.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}><Calendar size={14} /> {post.date}</div>
        </SectionReveal>
      </div>
      <article style={{ padding: '4rem 5% 6rem', background: 'white' }}>
        <SectionReveal style={{ maxWidth: '720px', margin: '0 auto' }}>
          {post.content.filter(Boolean).map((para, i) => (
            <p key={i} style={{ color: '#334155', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>{para}</p>
          ))}
        </SectionReveal>
      </article>
    </>
  )
}
