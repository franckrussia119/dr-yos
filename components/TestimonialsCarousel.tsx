'use client'
import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'


export default function TestimonialsCarousel({ items }: { items: { name: string; role: string; text: string }[] }) {
  const TESTIMONIALS = items.filter((t) => t.text)
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : 3)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, TESTIMONIALS.length - perView)
  const next = useCallback(() => setIndex((i) => Math.min(i + 1, maxIndex)), [maxIndex])
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), [])

  const visible = TESTIMONIALS.slice(index, index + perView)

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(1, Math.min(perView, TESTIMONIALS.length))}, minmax(0, 1fr))`, gap: '2rem', marginBottom: '2rem' }}>
        <AnimatePresence mode="wait">
          {visible.map((t, i) => (
            <motion.div
              key={index + '-' + i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="hover-lift"
              style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e8f5e9' }}
            >
              <Quote size={22} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: '#334155', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem', fontStyle: 'italic' }}>&ldquo;{t.text}&rdquo;</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: 'white', flexShrink: 0 }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>{t.name}</p>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {maxIndex > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button aria-label="Previous testimonials" onClick={prev} disabled={index === 0} style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--border)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: index === 0 ? 'default' : 'pointer', opacity: index === 0 ? 0.4 : 1 }}>
            <ChevronLeft size={16} />
          </button>
          <button aria-label="Next testimonials" onClick={next} disabled={index === maxIndex} style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--border)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: index === maxIndex ? 'default' : 'pointer', opacity: index === maxIndex ? 0.4 : 1 }}>
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
