import { NextRequest, NextResponse } from 'next/server'
import { saveMessage, notify } from '@/cms/messages'
import { sameOrigin } from '@/cms/auth'

export const dynamic = 'force-dynamic'
const s = (v: unknown, n = 3000) => String(v ?? '').trim().slice(0, n)

// Contact and quote forms. Kept in the admin page's inbox and notified by email/Telegram.
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  const b = await req.json().catch(() => ({}))
  if (b.company_website) return NextResponse.json({ success: true })
  const fields = { name: s(b.name, 200), email: s(b.email, 200), phone: s(b.phone, 60), subject: s(b.subject, 200), message: s(b.message, 5000) }
  if (!fields.name || (!fields.email && !fields.phone) || !fields.message) return NextResponse.json({ error: 'Enter your name, a way to reach you and a message.' }, { status: 422 })
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 422 })
  try { const m = saveMessage(b.kind === 'quote' ? 'quote' : 'contact', fields); await notify(m); return NextResponse.json({ success: true }) }
  catch { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
