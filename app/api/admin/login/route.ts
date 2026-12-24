import { NextRequest, NextResponse } from 'next/server'
import { COOKIE, adminConfigured, checkPassword, newSession, loginLimited, sameOrigin } from '@/cms/auth'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  if (!adminConfigured()) return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (loginLimited(ip)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 })
  const body = await req.json().catch(() => ({}))
  if (!checkPassword(String(body.password || ''))) {
    await new Promise((r) => setTimeout(r, 600))
    return NextResponse.json({ error: 'wrong_password' }, { status: 401 })
  }
  const s = newSession()
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, s.value, { httpOnly: true, sameSite: 'strict', secure: req.headers.get('x-forwarded-proto') === 'https' || req.nextUrl.protocol === 'https:', path: '/', maxAge: s.maxAge })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, '', { path: '/', maxAge: 0 })
  return res
}
