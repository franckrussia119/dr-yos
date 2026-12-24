import { NextRequest, NextResponse } from 'next/server'
import { isAdmin, sameOrigin } from '@/cms/auth'
import { listMessages, setRead, deleteMessage } from '@/cms/messages'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  return NextResponse.json({ messages: listMessages() })
}

export async function PATCH(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  try { setRead(String(b.id), !!b.read) } catch { return NextResponse.json({ error: 'not_found' }, { status: 404 }) }
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  const id = req.nextUrl.searchParams.get('id') || ''
  try { deleteMessage(id) } catch { return NextResponse.json({ error: 'not_found' }, { status: 404 }) }
  return NextResponse.json({ ok: true })
}
