import { NextRequest, NextResponse } from 'next/server'
import { saveMessage, notify } from '@/cms/messages'
import { sameOrigin } from '@/cms/auth'

// Receives every form of the site (contact, quote, booking…). Messages are
// kept in the admin page's inbox and emailed when email is configured.

export const dynamic = 'force-dynamic'
const hits = new Map<string, number[]>()

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  if (typeof body.company_website === 'string' && body.company_website) return NextResponse.json({ ok: true }) // honeypot

  const form = String(body.form || 'contact').replace(/[^\w -]/g, '').slice(0, 40) || 'contact'
  const raw = body.fields && typeof body.fields === 'object' ? body.fields as Record<string, unknown> : {}
  const fields: Record<string, string> = {}
  for (const [k, v] of Object.entries(raw).slice(0, 40)) {
    const key = k.replace(/[^\w-]/g, '').slice(0, 40)
    if (key && (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean')) fields[key] = String(v).trim().slice(0, 5000)
  }

  const errors: Record<string, string> = {}
  if ('name' in fields && !fields.name) errors.name = 'Enter your name.'
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Enter a valid email address, like name@company.com.'
  if (!fields.email && !fields.phone) errors.email = 'Enter your email address or phone number so we can reply.'
  if (Object.keys(errors).length) return NextResponse.json({ error: 'validation', errors }, { status: 422 })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now); hits.set(ip, recent)
  if (recent.length > 8) return NextResponse.json({ error: 'rate_limited' }, { status: 429 })

  try {
    const msg = saveMessage(form, fields)
    await notify(msg)
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('Form could not be saved', e)
    return NextResponse.json({ error: 'storage' }, { status: 500 })
  }
}
