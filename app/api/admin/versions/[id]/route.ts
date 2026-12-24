import { NextResponse } from 'next/server'
import { isAdmin } from '@/cms/auth'
import { readVersion } from '@/cms/store'

export const dynamic = 'force-dynamic'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function GET(_req: Request, ctx: any) {
  const params = await ctx.params
  if (!(await isAdmin())) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  const content = readVersion(params.id)
  if (!content) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json({ content })
}
