import 'server-only'
import fs from 'fs'
import path from 'path'
import { DEFAULT_CONTENT, type Content } from '@/content/defaults'
import { ITEM_TEMPLATES } from '@/content/schema'

// Content edited in /admin is stored as JSON in DATA_DIR (a persistent volume
// in production). Missing or invalid values fall back to content/defaults.ts.

export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data')
const FILE = path.join(DATA_DIR, 'content.json')
const HISTORY = path.join(DATA_DIR, 'history')
export const UPLOADS = path.join(DATA_DIR, 'uploads')
const KEEP_VERSIONS = 30

let cache: { mtime: number; content: Content } | null = null

export function getContent(): Content {
  try {
    const st = fs.statSync(FILE)
    if (cache && cache.mtime === st.mtimeMs) return cache.content
    const content = sanitize(JSON.parse(fs.readFileSync(FILE, 'utf8')), DEFAULT_CONTENT, '') as Content
    cache = { mtime: st.mtimeMs, content }
    return content
  } catch {
    return DEFAULT_CONTENT
  }
}

export function saveContent(input: unknown): Content {
  const content = sanitize(input, DEFAULT_CONTENT, '') as Content
  fs.mkdirSync(HISTORY, { recursive: true })
  if (!fs.existsSync(FILE)) {
    // First save: keep the original content so it can always be brought back.
    fs.writeFileSync(path.join(HISTORY, '0000-original.json'), JSON.stringify(DEFAULT_CONTENT, null, 2))
  } else {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-')
    fs.copyFileSync(FILE, path.join(HISTORY, `${stamp}.json`))
    const old = fs.readdirSync(HISTORY).filter((f) => f.endsWith('.json') && !f.startsWith('0000-')).sort()
    old.slice(0, Math.max(0, old.length - KEEP_VERSIONS)).forEach((f) => fs.rmSync(path.join(HISTORY, f), { force: true }))
  }
  const tmp = FILE + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify({ ...content, _savedAt: new Date().toISOString() }, null, 2))
  fs.renameSync(tmp, FILE)
  cache = null
  return content
}

export function listVersions(): { id: string; date: string; original: boolean }[] {
  try {
    return fs.readdirSync(HISTORY).filter((f) => /^[\w-]+\.json$/.test(f)).sort().reverse().map((f) => {
      const id = f.replace(/\.json$/, '')
      return { id, original: id.startsWith('0000-'), date: id.replace(/^(\d{4}-\d\d-\d\d)T(\d\d)-(\d\d)-(\d\d)-\d+Z$/, '$1T$2:$3:$4Z') }
    })
  } catch { return [] }
}

export function readVersion(id: string): Content | null {
  if (!/^[\w-]+$/.test(id)) return null
  try { return sanitize(JSON.parse(fs.readFileSync(path.join(HISTORY, `${id}.json`), 'utf8')), DEFAULT_CONTENT, '') as Content } catch { return null }
}

export function savedAt(): string | null {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8'))._savedAt || null } catch { return null }
}

// ---- Validation: keep only known fields, with the right types ----

const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i
const SAFE_SRC = /^(\/[\w\-./%]+\.(jpe?g|png|webp|gif|svg|avif)|\/media\/[\w.-]+|https:\/\/[^\s"'<>]+)$/i
const LINK_KEYS = ['link', 'url', 'href', 'website', 'map', 'mapUrl', 'video', 'videoUrl']

function sanitize(value: unknown, def: unknown, p: string): unknown {
  if (typeof def === 'string') {
    if (typeof value !== 'string') return def
    const v = value.slice(0, 20000)
    const key = p.split('.').pop() || ''
    if (key === 'src') return v === '' || SAFE_SRC.test(v) ? v : def
    if (LINK_KEYS.includes(key) || p.includes('.social.')) return v === '' || SAFE_URL.test(v.trim()) ? v.trim() : ''
    return v
  }
  if (typeof def === 'number') return typeof value === 'number' && isFinite(value) ? value : def
  if (typeof def === 'boolean') return typeof value === 'boolean' ? value : def
  if (Array.isArray(def)) {
    if (!Array.isArray(value)) return def
    const tpl = def.length ? def[0] : ITEM_TEMPLATES[p.replace(/\.\d+/g, '')]
    if (tpl === undefined) return def
    return value.slice(0, 300).map((v, i) => sanitize(v, tpl, `${p}.${i}`))
  }
  if (def && typeof def === 'object') {
    const src = value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
    const inItem = /\.\d+(\.|$)/.test(p)
    const out: Record<string, unknown> = {}
    for (const k of Object.keys(def)) {
      const d = (def as Record<string, unknown>)[k]
      out[k] = k in src ? sanitize(src[k], d, p ? `${p}.${k}` : k) : inItem ? blank(d) : d
    }
    return out
  }
  return def
}

function blank(d: unknown): unknown {
  if (typeof d === 'string') return ''
  if (Array.isArray(d)) return []
  if (d && typeof d === 'object') return Object.fromEntries(Object.entries(d).map(([k, v]) => [k, blank(v)]))
  return d
}
