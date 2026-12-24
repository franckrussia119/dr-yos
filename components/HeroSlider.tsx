'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type Slide = {
  img: string; tag: string; title: string; highlight: string; sub: string
  cta1: string; cta1href: string; cta2: string; cta2href: string
}

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0)

  const next = useCallback(() => setActive((i) => (i + 1) % slides.length), [slides.length])
  const prev = useCallback(() => setActive((i) => (i - 1 + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const s = slides[active]

  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden', minHeight: '640px' }}>
      <AnimatePresence mode="sync">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 6.5, ease: 'linear' } }}
          style={{ position: 'absolute', inset: 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.img} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(6,16,32,0.92) 0%, rgba(6,16,32,0.68) 55%, rgba(6,16,32,0.4) 100%)' }} />
        </motion.div>
      </AnimatePresence>

      <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'center', padding: '0 5%', paddingTop: '106px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ maxWidth: '700px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(46,204,113,0.16)', border: '1px solid rgba(46,204,113,0.4)', padding: '0.4rem 1rem', borderRadius: '50px', marginBottom: '1.5rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2ecc71', display: 'inline-block' }} />
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2ecc71' }}>{s.tag}</span>
            </div>
            <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
              {s.title}<br /><span style={{ color: '#2ecc71' }}>{s.highlight}</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '560px' }}>{s.sub}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href={s.cta1href} style={{ background: '#2ecc71', color: 'white', padding: '0.9rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: '999px', display: 'inline-block' }}>{s.cta1}</Link>
              <Link href={s.cta2href} style={{ background: 'transparent', color: 'white', padding: '0.9rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', border: '2px solid rgba(255,255,255,0.5)', borderRadius: '999px', display: 'inline-block' }}>{s.cta2}</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '1.25rem', zIndex: 2 }}>
        <button onClick={prev} aria-label="Previous slide" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '50%', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(6px)' }}>
          <ChevronLeft size={16} color="white" />
        </button>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Go to slide ${i + 1}`} style={{ width: i === active ? 32 : 10, height: 10, borderRadius: '5px', background: i === active ? '#2ecc71' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }} />
          ))}
        </div>
        <button onClick={next} aria-label="Next slide" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '50%', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(6px)' }}>
          <ChevronRight size={16} color="white" />
        </button>
      </div>

      <div style={{ position: 'absolute', bottom: '2.5rem', right: '5%', zIndex: 2 }}>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#2ecc71' }}>0{active + 1}</span>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem' }}> / 0{slides.length}</span>
      </div>
    </section>
  )
}
