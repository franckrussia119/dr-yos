'use client'
import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      setStatus('sent')
      setEmail('')
    } catch { setStatus('idle') }
  }

  if (status === 'sent') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', color: 'white' }}>
        <CheckCircle2 size={20} color="white" />
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>Thanks for subscribing!</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', maxWidth: 440, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
      <input
        required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        style={{ flex: 1, minWidth: 220, padding: '0.9rem 1.25rem', borderRadius: 999, border: 'none', fontSize: '0.9rem', outline: 'none' }}
      />
      <button type="submit" disabled={status === 'sending'} style={{ background: 'var(--secondary)', color: 'white', border: 'none', padding: '0.9rem 1.75rem', borderRadius: 999, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <Send size={14} /> {status === 'sending' ? 'Sending...' : 'Subscribe'}
      </button>
    </form>
  )
}
