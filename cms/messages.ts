import 'server-only'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { DATA_DIR, getContent } from './store'

// Messages sent through the site's forms (contact, quote…). Each is saved as a
// JSON file in DATA_DIR/messages and listed in the admin page. If email is
// configured (RESEND_API_KEY), a copy is also emailed to the site's inbox.

const DIR = path.join(DATA_DIR, 'messages')
export type Message = { id: string; form: string; fields: Record<string, string>; createdAt: string; read: boolean }

export function saveMessage(form: string, fields: Record<string, string>): Message {
  fs.mkdirSync(DIR, { recursive: true })
  const createdAt = new Date().toISOString()
  const id = `${createdAt.replace(/[:.]/g, '-')}-${crypto.randomBytes(3).toString('hex')}`
  const msg: Message = { id, form, fields, createdAt, read: false }
  fs.writeFileSync(path.join(DIR, `${id}.json`), JSON.stringify(msg, null, 2))
  return msg
}

export function listMessages(): Message[] {
  try {
    return fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort().reverse().slice(0, 1000)
      .map((f) => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) as Message } catch { return null } })
      .filter((m): m is Message => !!m)
  } catch { return [] }
}

function file(id: string) {
  if (!/^[\w-]+$/.test(id)) throw new Error('bad id')
  return path.join(DIR, `${id}.json`)
}
export function setRead(id: string, read: boolean) {
  const f = file(id)
  const m = JSON.parse(fs.readFileSync(f, 'utf8')) as Message
  m.read = read
  fs.writeFileSync(f, JSON.stringify(m, null, 2))
}
export function deleteMessage(id: string) { fs.rmSync(file(id), { force: true }) }

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
const label = (k: string) => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').replace(/^./, (c) => c.toUpperCase())

/** Emails / Telegrams the message to the team when configured. Never throws. */
export async function notify(m: Message) {
  const site = (getContent() as { site?: { name?: string; email?: string } }).site || {}
  const lines = Object.entries(m.fields).filter(([, v]) => v).map(([k, v]) => `${label(k)}: ${v}`)
  const subject = `${site.name || 'Website'}: new ${m.form} message${m.fields.name ? ` from ${m.fields.name}` : ''}`
  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL || site.email
  if (key && to) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Website <onboarding@resend.dev>',
          to: [to], subject,
          reply_to: m.fields.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.fields.email) ? m.fields.email : undefined,
          text: lines.join('\n'),
          html: `<p>${Object.entries(m.fields).filter(([, v]) => v).map(([k, v]) => `<strong>${esc(label(k))}:</strong> <span style="white-space:pre-wrap">${esc(v)}</span>`).join('<br>')}</p>`,
        }),
      })
      if (!r.ok) console.error('Form email failed', r.status, await r.text())
    } catch (e) { console.error('Form email failed', e) }
  }
  const tg = process.env.TELEGRAM_TOKEN, chat = process.env.TELEGRAM_CHAT_ID
  if (tg && chat) {
    try { await fetch(`https://api.telegram.org/bot${tg}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: `${subject}\n\n${lines.join('\n')}`.slice(0, 4000) }) }) }
    catch (e) { console.error('Telegram failed', e) }
  }
}
