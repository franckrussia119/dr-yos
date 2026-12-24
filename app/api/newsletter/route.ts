import { NextRequest, NextResponse } from 'next/server'
import { saveMessage, notify } from '@/cms/messages'
import { sameOrigin } from '@/cms/auth'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  const { email } = await req.json().catch(() => ({}))
  const e = String(email || '').trim().slice(0, 200)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 422 })
  try { const m = saveMessage('newsletter', { email: e }); await notify(m); return NextResponse.json({ success: true }) }
  catch { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
