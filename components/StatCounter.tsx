'use client'
import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

// Animated figure. Counts up when the text starts with a number (e.g. "300+").
export default function StatCounter({ text, label, icon, dark = true }: { text: string; label: string; icon?: React.ReactNode; dark?: boolean }) {
  const m = /^([^\d]*)([\d,.\s]+)(.*)$/.exec(text.trim())
  const value = m ? Number(m[2].replace(/[\s,]/g, '')) : NaN
  const animate = !!m && isFinite(value)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 1200, bounce: 0 })
  useEffect(() => { if (inView && animate) motionVal.set(value) }, [inView, value, motionVal, animate])
  useEffect(() => spring.on('change', (latest) => { if (ref.current) ref.current.textContent = Math.round(latest).toLocaleString('en') }), [spring])
  return (
    <div style={{ textAlign: 'center' }}>
      {icon && <div style={{ marginBottom: '0.6rem', display: 'flex', justifyContent: 'center' }}>{icon}</div>}
      <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: dark ? 'white' : '#061020', lineHeight: 1 }}>
        {animate ? <>{m![1]}<span ref={ref}>0</span>{m![3]}</> : text}
      </div>
      <p style={{ color: dark ? 'rgba(255,255,255,0.6)' : '#64748b', fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.4rem' }}>{label}</p>
    </div>
  )
}
