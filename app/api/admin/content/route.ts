import { NextRequest, NextResponse } from 'next/server'
import { isAdmin, sameOrigin, adminConfigured } from '@/cms/auth'
import { getContent, saveContent, listVersions, savedAt, DATA_DIR } from '@/cms/store'
import { listMessages } from '@/cms/messages'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out', configured: adminConfigured() }, { status: 401 })
  return NextResponse.json({ content: getContent(), versions: listVersions(), savedAt: savedAt(), unread: listMessages().filter((m) => !m.read).length })
}

export async function PUT(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  const body = await req.json().catch(() => null)
  if (!body || typeof body.content !== 'object') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  try {
    const content = saveContent(body.content)
    return NextResponse.json({ ok: true, content, versions: listVersions(), savedAt: savedAt() })
  } catch (e) {
    console.error('Admin: could not save content in', DATA_DIR, e)
    return NextResponse.json({ error: 'storage', message: `The site could not write to ${DATA_DIR}. Add a persistent storage volume at that path in Coolify.` }, { status: 500 })
  }
}
