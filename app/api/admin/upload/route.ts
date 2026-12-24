import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { isAdmin, sameOrigin } from '@/cms/auth'
import { UPLOADS } from '@/cms/store'

export const dynamic = 'force-dynamic'
const MAX = 15 * 1024 * 1024

function kind(b: Buffer): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg'
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png'
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') return 'webp'
  if (b.subarray(0, 4).toString() === 'GIF8') return 'gif'
  return null
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!file || typeof file === 'string') return NextResponse.json({ error: 'Choose a photo.' }, { status: 400 })
  if (file.size > MAX) return NextResponse.json({ error: 'This photo is larger than 15 MB. Use a smaller version.' }, { status: 413 })
  const buf = Buffer.from(await file.arrayBuffer())
  const ext = kind(buf)
  if (!ext) return NextResponse.json({ error: 'Use a JPG, PNG, WebP or GIF image.' }, { status: 415 })
  try {
    fs.mkdirSync(UPLOADS, { recursive: true })
    const name = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}.${ext}`
    fs.writeFileSync(path.join(UPLOADS, name), buf)
    return NextResponse.json({ src: `/media/${name}` })
  } catch (e) {
    console.error('Admin upload failed', e)
    return NextResponse.json({ error: 'The photo could not be saved. Check the storage volume in Coolify.' }, { status: 500 })
  }
}
