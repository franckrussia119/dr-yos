import 'server-only'
import crypto from 'crypto'
import { cookies } from 'next/headers'
import type { NextRequest } from 'next/server'

// Admin sign-in: one password, set as ADMIN_PASSWORD in Coolify.
// The session cookie is signed; changing the password signs everyone out.

export const COOKIE = 'site_admin'
const DAYS = 14

export function adminConfigured() {
  return (process.env.ADMIN_PASSWORD || '').length >= 8
}

function secret() {
  return crypto.createHash('sha256').update(`${process.env.SESSION_SECRET || ''}|${process.env.ADMIN_PASSWORD || ''}|site-admin`).digest()
}
function sign(v: string) {
  return crypto.createHmac('sha256', secret()).update(v).digest('base64url')
}

export function checkPassword(pw: string) {
  if (!adminConfigured()) return false
  const a = crypto.createHash('sha256').update(String(pw)).digest()
  const b = crypto.createHash('sha256').update(process.env.ADMIN_PASSWORD as string).digest()
  return crypto.timingSafeEqual(a, b)
}

export function newSession() {
  const exp = String(Date.now() + DAYS * 864e5)
  return { value: `${exp}.${sign(exp)}`, maxAge: DAYS * 86400 }
}

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false
  const store = await cookies()
  const v = store.get(COOKIE)?.value || ''
  const [exp, sig] = v.split('.')
  if (!exp || !sig || Number(exp) < Date.now()) return false
  const good = sign(exp)
  return good.length === sig.length && crypto.timingSafeEqual(Buffer.from(good), Buffer.from(sig))
}

// Blocks requests sent from other websites.
export function sameOrigin(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (!origin) return true
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  try { return new URL(origin).host === host } catch { return false }
}

const attempts = new Map<string, number[]>()
export function loginLimited(ip: string) {
  const now = Date.now()
  const recent = (attempts.get(ip) || []).filter((t) => now - t < 15 * 60_000)
  recent.push(now)
  attempts.set(ip, recent)
  return recent.length > 10
}
