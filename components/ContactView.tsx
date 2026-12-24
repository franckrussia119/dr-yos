'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Clock, Globe2, MapPin, CheckCircle2 } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'

type Props = { c: { tag: string; title: string; formTitle: string; success: string }; site: { email: string; phone: string; hours: string; locations: string; address: string } }

export default function Contact({ c, site }: Props) {
  const contactInfo = [
    { icon: Mail, title: 'Email', val: site.email },
    { icon: Phone, title: 'Phone', val: site.phone },
    { icon: MapPin, title: 'Address', val: site.address },
    { icon: Clock, title: 'Hours', val: site.hours },
    { icon: Globe2, title: 'Locations', val: site.locations },
  ].filter((x) => x.val)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'sent' : 'error')
      if (!res.ok) { const d = await res.json().catch(() => ({})); setError(d.error || '') }
      if (res.ok) setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch { setStatus('error') }
  }

  return (
    <>
      <div style={{ paddingTop: '106px', background: '#061020', padding: '6rem 5% 4rem', minHeight: '280px', display: 'flex', alignItems: 'center' }}>
        <SectionReveal style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <span className="section-tag">{c.tag}</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white' }}>{c.title}</h1>
        </SectionReveal>
      </div>

      <section style={{ padding: '5rem 5%', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem' }}>
          <SectionReveal>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#061020', marginBottom: '2rem' }}>{c.formTitle}</h2>
            {status === 'sent' ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#f0fdf4', border: '1px solid #2ecc71', padding: '2.5rem', borderRadius: '12px', textAlign: 'center' }}>
                <CheckCircle2 size={32} color="#2ecc71" style={{ margin: '0 auto 0.75rem', display: 'block' }} />
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#16a34a', fontSize: '1.1rem' }}>{c.success}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Name</label>
                    <input type="text" className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Email</label>
                    <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Phone</label>
                  <input type="tel" className="form-input" placeholder="+237 650 000 000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Subject</label>
                  <select className="form-input" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                    <option value="">Select subject...</option>
                    <option>Pharmaceutical Manufacturing</option>
                    <option>Medical Supplies - Bulk Order</option>
                    <option>Nutrition Consultation</option>
                    <option>Health Coaching</option>
                    <option>Online Pharmacy Order</option>
                    <option>Partnership &amp; Investment</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#061020' }}>Message</label>
                  <textarea className="form-input" rows={5} placeholder="How can we help you?" value={form.message} onChange={e => setForm({...form, message: e.target.value})} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" disabled={status === 'sending'} style={{ background: '#2ecc71', color: 'white', padding: '1rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', borderRadius: '999px' }}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'error' && <p style={{ color: '#e74c3c', fontSize: '0.85rem' }}>{error || 'Something went wrong. Please email us directly.'}</p>}
              </form>
            )}
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#061020', marginBottom: '2rem' }}>Our Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {contactInfo.map((item, i) => (
                <div key={i} className="hover-lift" style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', background: 'white', borderRadius: '12px', border: '1px solid #e8f5e9' }}>
                  <div style={{ width: 48, height: 48, background: '#dcfce7', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={22} color="#16a34a" />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', marginBottom: '0.35rem' }}>{item.title}</p>
                    <p style={{ color: '#061020', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', wordBreak: 'break-word', whiteSpace: 'pre-line' }}>{item.title === 'Email' ? <a href={`mailto:${item.val}`}>{item.val}</a> : item.title === 'Phone' ? <a href={`tel:${item.val.replace(/[^\d+]/g, '')}`}>{item.val}</a> : item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
