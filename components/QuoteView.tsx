'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

type Props = { q: { tag: string; title: string; text: string; success: string }; services: string[] }

export default function Quote({ q, services }: Props) {
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState('idle')
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({...form, subject: form.service, kind: 'quote'}) })
      setStatus(res.ok ? 'sent' : 'error')
      if (!res.ok) { const d = await res.json().catch(() => ({})); setError(d.error || '') }
    } catch { setStatus('error') }
  }
  return (
    <>
      <div style={{ paddingTop: '106px', background: 'linear-gradient(135deg, #061020, #0a2040)', padding: '6rem 5% 4rem', minHeight: '280px', display: 'flex', alignItems: 'center' }}>
        <SectionReveal style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', width: '100%' }}>
          <span className="section-tag">{q.tag}</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white' }}>{q.title}</h1>
          {q.text && <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '1rem' }}>{q.text}</p>}
        </SectionReveal>
      </div>
      <section style={{ padding: '5rem 5%', background: '#f8fafc' }}>
        <SectionReveal style={{ maxWidth: '700px', margin: '0 auto' }}>
          {status === 'sent' ? (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'white', padding: '4rem', borderRadius: '16px', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <CheckCircle2 size={48} color="#2ecc71" style={{ margin: '0 auto 1rem', display: 'block' }} />
              <p style={{ color: '#334155', lineHeight: 1.7, fontWeight: 600 }}>{q.success}</p>
            </motion.div>
          ) : (
            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
                  <div><label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Name *</label><input type="text" className="form-input" placeholder="Your full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
                  <div><label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Email *</label><input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required /></div>
                </div>
                <div><label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Phone</label><input type="tel" className="form-input" placeholder="+237 650 000 000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
                <div><label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Service Required *</label>
                  <select className="form-input" value={form.service} onChange={e => setForm({...form, service: e.target.value})} required>
                    <option value="">Select service...</option>
                    {services.map((s) => <option key={s}>{s}</option>)}<option>Partnership Inquiry</option><option>Other</option>
                  </select>
                </div>
                <div><label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Details *</label><textarea className="form-input" rows={5} placeholder="Describe your requirements in detail..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} required style={{ resize: 'vertical' }} /></div>
                <button type="submit" disabled={status === 'sending'} style={{ background: '#2ecc71', color: 'white', padding: '1.1rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', borderRadius: '999px' }}>{status === 'sending' ? 'Submitting...' : 'Submit Request'}</button>
                {status === 'error' && <p style={{ color: '#e74c3c', fontSize: '0.85rem' }}>{error || 'Something went wrong. Please contact us directly.'}</p>}
              </form>
            </div>
          )}
        </SectionReveal>
      </section>
    </>
  )
}
