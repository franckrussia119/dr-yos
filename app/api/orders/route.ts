import { NextRequest, NextResponse } from 'next/server'
import { saveMessage, notify } from '@/cms/messages'
import { sameOrigin } from '@/cms/auth'
import { getCatalog } from '@/lib/catalog'

export const dynamic = 'force-dynamic'
const s = (v: unknown, n = 2000) => String(v ?? '').trim().slice(0, n)

// Order requests from the cart. Prices are recomputed from the catalog, so the
// total cannot be changed by the visitor. No payment is taken online.
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  const b = await req.json().catch(() => ({}))
  const c = b.customer || {}
  const customer = { name: s(c.name, 200), email: s(c.email, 200), phone: s(c.phone, 60), address: s(c.address, 500), notes: s(c.notes, 2000) }
  if (!customer.name || !customer.phone) return NextResponse.json({ error: 'Enter your name and phone number.' }, { status: 422 })
  const { products } = getCatalog()
  const lines: string[] = []
  let total = 0
  for (const it of Array.isArray(b.items) ? b.items.slice(0, 100) : []) {
    const p = products.find((x) => x.slug === it?.slug || x.id === it?.id || x.name === it?.name)
    const qty = Math.max(1, Math.min(999, Math.floor(Number(it?.qty) || 1)))
    if (!p) continue
    const price = p.salePriceXAF ?? p.priceXAF
    total += price * qty
    lines.push(`${qty} × ${p.name} (${p.unit}) — ${new Intl.NumberFormat('en-US').format(price * qty)} XAF`)
  }
  if (!lines.length) return NextResponse.json({ error: 'Your cart is empty.' }, { status: 422 })
  try {
    const m = saveMessage('order', { ...customer, items: lines.join('\n'), total: `${new Intl.NumberFormat('en-US').format(total)} XAF` })
    await notify(m)
    return NextResponse.json({ success: true })
  } catch { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
