'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react'
import { useCart } from './CartContext'
import { formatXAF, formatUSD } from '@/lib/currency'
import { BRAND } from '@/lib/brand'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, clearCart, totalXAF, itemCount } = useCart()
  const [step, setStep] = useState<'cart' | 'checkout' | 'sent'>('cart')
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', notes: '' })
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleClose = () => { closeCart(); setTimeout(() => setStep('cart'), 300) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true); setError('')
    try {
      const res = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          items: items.map((i) => ({ slug: i.product.slug, id: i.product.id, name: i.product.name, qty: i.qty })),
          totalXAF,
        }),
      })
      if (res.ok) { setStep('sent'); clearCart() }
      else { const d = await res.json().catch(() => ({})); setError(d.error || 'The order could not be sent. Please try again.') }
    } catch { setError('No connection. Please check your internet and try again.') }
    setSending(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(6,16,32,0.6)', zIndex: 2000 }}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 'min(440px, 100vw)', background: 'white', zIndex: 2001, display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 40px rgba(0,0,0,0.2)' }}
          >
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#061020', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShoppingBag size={20} color="#2ecc71" />
                {step === 'checkout' ? 'Checkout' : step === 'sent' ? 'Order Sent' : `Your Order (${itemCount})`}
              </h3>
              <button onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}><X size={22} /></button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {step === 'sent' ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <CheckCircle2 size={56} color="#2ecc71" style={{ margin: '0 auto 1.25rem', display: 'block' }} />
                  <h4 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: '#061020', marginBottom: '0.75rem' }}>Order Request Received!</h4>
                  <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: '0.9rem' }}>{BRAND.orderSuccess}</p>
                </motion.div>
              ) : step === 'checkout' ? (
                <form id="checkout-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ background: '#f8fafc', borderRadius: 10, padding: '1rem', marginBottom: '0.5rem' }}>
                    <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.8rem', color: '#061020', marginBottom: '0.5rem' }}>Order Summary</p>
                    {items.map((i) => (
                      <div key={i.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem' }}>
                        <span>{i.qty}x {i.product.name}</span>
                        <span>{formatXAF(i.product.priceXAF * i.qty)}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#061020', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid #e2e8f0' }}>
                      <span>Total</span><span>{formatXAF(totalXAF)}</span>
                    </div>
                  </div>
                  <input required className="form-input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" className="form-input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  <input required type="tel" className="form-input" placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  <input className="form-input" placeholder="Delivery address (optional for services)" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                  <textarea className="form-input" rows={3} placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} style={{ resize: 'vertical' }} />
                </form>
              ) : items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#94a3b8' }}>
                  <ShoppingBag size={48} style={{ margin: '0 auto 1rem', display: 'block', opacity: 0.3 }} />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {items.map((i) => (
                    <div key={i.product.id} style={{ display: 'flex', gap: '0.875rem', paddingBottom: '1rem', borderBottom: '1px solid #f0f0f0' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={i.product.image} alt={i.product.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#061020', marginBottom: '0.2rem' }}>{i.product.name}</p>
                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.5rem' }}>{i.product.unit}</p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #e2e8f0', borderRadius: 999, padding: '0.15rem' }}>
                            <button onClick={() => updateQty(i.product.id, i.qty - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={12} /></button>
                            <span style={{ fontSize: '0.8rem', fontWeight: 700, minWidth: 14, textAlign: 'center' }}>{i.qty}</span>
                            <button onClick={() => updateQty(i.product.id, i.qty + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={12} /></button>
                          </div>
                          <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#2ecc71' }}>{formatXAF(i.product.priceXAF * i.qty)}</p>
                        </div>
                      </div>
                      <button onClick={() => removeItem(i.product.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e1', height: 'fit-content' }}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {step !== 'sent' && items.length > 0 && (
              <div style={{ padding: '1.5rem', borderTop: '1px solid #eee' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#061020' }}>Total</span>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#061020' }}>{formatXAF(totalXAF)}</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.75rem' }}>{formatUSD(totalXAF)}</p>
                  </div>
                </div>
                {step === 'checkout' ? (
                  <button type="submit" form="checkout-form" disabled={sending} className="cta-btn" style={{ width: '100%', textAlign: 'center', border: 'none' }}>
                    {sending ? 'Sending...' : 'Submit Order Request'}
                  </button>
                ) : (
                  <button onClick={() => setStep('checkout')} className="cta-btn" style={{ width: '100%', textAlign: 'center', border: 'none' }}>
                    Proceed to Checkout
                  </button>
                )}
                {error && <p role="alert" style={{ textAlign: 'center', color: '#c0392b', fontSize: '0.82rem', marginTop: '0.75rem' }}>{error}</p>}
                <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.72rem', marginTop: '0.75rem' }}>{BRAND.orderNote}</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
