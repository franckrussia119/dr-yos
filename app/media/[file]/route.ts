import fs from 'fs'
import path from 'path'
import { UPLOADS } from '@/cms/store'

export const dynamic = 'force-dynamic'
const TYPES: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' }

// Serves photos uploaded from the admin page.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function GET(_req: Request, ctx: any) {
  const params = await ctx.params
  const m = /^[\w-]+\.(jpg|png|webp|gif)$/.exec(params.file)
  if (!m) return new Response('Not found', { status: 404 })
  try {
    const buf = fs.readFileSync(path.join(UPLOADS, params.file))
    return new Response(buf, { headers: { 'Content-Type': TYPES[m[1]], 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
