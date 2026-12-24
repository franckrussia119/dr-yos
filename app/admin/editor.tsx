'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowDown, Trash2, Plus, ChevronDown, ChevronRight, Upload, ExternalLink, LogOut, Check, History, X, Inbox, Mail, Phone } from 'lucide-react'
import { SECTIONS } from '@/content/schema'
import type { Field } from '@/cms/types'

type Json = any // eslint-disable-line @typescript-eslint/no-explicit-any
type Version = { id: string; date: string; original?: boolean }

// ---------- helpers ----------
function getAt(obj: Json, path: string): Json {
  if (!path) return obj
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj)
}
function setAt(obj: Json, path: string, value: Json): Json {
  if (!path) return value
  const [k, ...rest] = path.split('.')
  const copy = Array.isArray(obj) ? [...obj] : { ...(obj || {}) }
  copy[k] = setAt(copy[k], rest.join('.'), value)
  return copy
}
function blankFor(fields: Field[]): Json {
  if (fields.length === 1 && fields[0].k === '') return blankValue(fields[0])
  return Object.fromEntries(fields.map((f) => [f.k, blankValue(f)]))
}
function blankValue(f: Field): Json {
  if (f.type === 'image') return { src: '', pos: 'center', alt: '' }
  if (f.type === 'strings' || f.type === 'list') return []
  return ''
}
const join = (a: string, b: string) => (a && b ? `${a}.${b}` : a || b)
const when = (iso: string) => {
  const d = new Date(iso)
  return isNaN(+d) ? iso : d.toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

// ---------- app ----------
export default function Editor() {
  const [state, setState] = useState<'loading' | 'signed-out' | 'not-configured' | 'ready'>('loading')
  const [content, setContent] = useState<Json>(null)
  const [saved, setSaved] = useState<string>('')
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [versions, setVersions] = useState<Version[]>([])
  const [unread, setUnread] = useState(0)
  const [tab, setTab] = useState(SECTIONS[0].id)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ tone: 'ok' | 'error' | 'info'; text: string } | null>(null)
  const dirty = content !== null && JSON.stringify(content) !== saved

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/content', { cache: 'no-store' })
    const d = await r.json().catch(() => ({}))
    if (r.status === 401) return setState(d.configured === false ? 'not-configured' : 'signed-out')
    setContent(d.content); setSaved(JSON.stringify(d.content)); setVersions(d.versions || []); setSavedAt(d.savedAt); setUnread(d.unread || 0); setState('ready')
  }, [])
  useEffect(() => { load() }, [load])

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  async function save() {
    setBusy(true); setMsg(null)
    try {
      const r = await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content }) })
      const d = await r.json().catch(() => ({}))
      if (r.status === 401) { setState('signed-out'); return }
      if (!r.ok) throw new Error(d.message || 'The changes could not be saved. Try again.')
      setContent(d.content); setSaved(JSON.stringify(d.content)); setVersions(d.versions || []); setSavedAt(d.savedAt)
      setMsg({ tone: 'ok', text: 'Saved. The changes are live on the website.' })
    } catch (e) {
      setMsg({ tone: 'error', text: (e as Error).message })
    } finally { setBusy(false) }
  }

  async function restore(v: Version) {
    if (dirty && !confirm('You have unsaved changes. Discard them and load this earlier version?')) return
    const r = await fetch(`/api/admin/versions/${v.id}`)
    const d = await r.json().catch(() => ({}))
    if (!r.ok) return setMsg({ tone: 'error', text: 'That version could not be loaded.' })
    setContent(d.content); setTab(SECTIONS[0].id)
    setMsg({ tone: 'info', text: `${v.original ? 'The original content' : `The version from ${when(v.date)}`} is loaded. Check it, then press "Save changes" to put it back on the website.` })
    window.scrollTo(0, 0)
  }

  async function signOut() {
    if (dirty && !confirm('You have unsaved changes. Sign out anyway?')) return
    await fetch('/api/admin/login', { method: 'DELETE' })
    setState('signed-out'); setContent(null)
  }

  if (state === 'loading') return <div className="adm-login"><p style={{ color: '#fff' }}>Loading…</p></div>
  if (state === 'not-configured') return <NotConfigured />
  if (state === 'signed-out') return <SignIn onDone={load} />

  const section = SECTIONS.find((s) => s.id === tab)
  const choose = (id: string) => { setTab(id); setMsg(null); window.scrollTo({ top: 0 }) }

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-top-in">
          <div className="adm-brand"><span>{content?.site?.name || 'Website'}</span><small>Edit the website</small></div>
          <span className={`adm-status ${dirty ? 'dirty' : ''}`} aria-live="polite">
            {dirty ? 'Unsaved changes' : <><Check size={16} aria-hidden /> {savedAt ? `Saved ${when(savedAt)}` : 'Up to date'}</>}
          </span>
          <button className="adm-btn adm-btn--primary" onClick={save} disabled={!dirty || busy}>{busy ? 'Saving…' : 'Save changes'}</button>
          <a className="adm-btn adm-btn--dark" href={section?.page || '/'} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden /> View site</a>
          <button className="adm-btn adm-btn--dark adm-icon" onClick={signOut} aria-label="Sign out" title="Sign out"><LogOut size={16} /></button>
        </div>
      </header>

      <div className="adm-body">
        <nav className="adm-nav" aria-label="Parts of the website">
          {SECTIONS.map((s) => <button key={s.id} aria-current={tab === s.id} onClick={() => choose(s.id)}>{s.label}</button>)}
          <hr />
          <button aria-current={tab === 'messages'} onClick={() => choose('messages')}><Inbox size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} aria-hidden />Messages{unread > 0 && <span className="adm-badge">{unread}</span>}</button>
          <button aria-current={tab === 'history'} onClick={() => choose('history')}><History size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} aria-hidden />Earlier versions</button>
        </nav>

        <main className="adm-panel">
          <div className="adm-mobile-nav" style={{ marginBottom: '1.25rem' }}>
            <label className="adm-label" htmlFor="adm-section">Part of the website</label>
            <select id="adm-section" className="adm-input" value={tab} onChange={(e) => choose(e.target.value)}>
              {SECTIONS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              <option value="messages">Messages{unread ? ` (${unread} new)` : ''}</option>
              <option value="history">Earlier versions</option>
            </select>
          </div>

          {msg && <div className={`adm-notice adm-notice--${msg.tone}`} role="status">{msg.text}</div>}

          {section ? (
            <>
              <div className="adm-panel-head">
                <div>
                  <h1>{section.label}</h1>
                  {section.intro && <p>{section.intro}</p>}
                </div>
              </div>
              {section.fields.map((f) => (
                <FieldEditor key={f.k} field={f} path={f.k} value={getAt(content, f.k)} onChange={(p, v) => setContent((c: Json) => setAt(c, p, v))} />
              ))}
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="adm-btn adm-btn--primary" onClick={save} disabled={!dirty || busy}>{busy ? 'Saving…' : 'Save changes'}</button>
                {dirty && <button className="adm-btn" onClick={() => { if (confirm('Undo all changes since the last save?')) { setContent(JSON.parse(saved)); setMsg(null) } }}>Undo unsaved changes</button>}
              </div>
            </>
          ) : tab === 'messages' ? (
            <Messages onUnread={setUnread} />
          ) : (
            <Versions versions={versions} onRestore={restore} />
          )}
        </main>
      </div>
    </div>
  )
}

// ---------- fields ----------
function FieldEditor({ field, path, value, onChange, nested }: { field: Field; path: string; value: Json; onChange: (path: string, v: Json) => void; nested?: boolean }) {
  const id = `f-${path.replace(/\./g, '-') || 'root'}`
  const label = <label className="adm-label" htmlFor={id}>{field.label}</label>
  const hint = field.hint && <p className="adm-hint">{field.hint}</p>

  if (field.type === 'image') {
    return <div className="adm-field">{!nested || field.k ? <span className="adm-label">{field.label}</span> : null}<ImageEditor id={id} value={value || {}} onChange={(v) => onChange(path, v)} />{hint}</div>
  }
  if (field.type === 'list') {
    return <div className="adm-field"><span className="adm-label">{field.label}</span>{hint}<ListEditor field={field} path={path} value={Array.isArray(value) ? value : []} onChange={onChange} /></div>
  }
  if (field.type === 'strings') {
    return <div className="adm-field"><span className="adm-label">{field.label}</span>{hint}<StringsEditor label={field.itemLabel || 'item'} value={Array.isArray(value) ? value : []} onChange={(v) => onChange(path, v)} /></div>
  }
  const v = typeof value === 'string' ? value : ''
  return (
    <div className="adm-field">
      {label}
      {field.type === 'textarea'
        ? <textarea id={id} className="adm-input" value={v} rows={Math.min(10, Math.max(3, Math.ceil(v.length / 80)))} onChange={(e) => onChange(path, e.target.value)} />
        : <input id={id} className="adm-input" type={field.type === 'email' ? 'email' : field.type === 'url' ? 'url' : 'text'} value={v} onChange={(e) => onChange(path, e.target.value)} placeholder={field.type === 'url' ? 'https://' : undefined} />}
      {field.type === 'url' && v && !/^(https?:\/\/|mailto:|tel:|\/)/i.test(v) && <p className="adm-hint" style={{ color: '#8b2323' }}>Start the link with https:// or it won’t be saved.</p>}
      {hint}
    </div>
  )
}

const POSITIONS: [string, string][] = [['center 10%', 'Top'], ['center 25%', 'Upper part'], ['center', 'Middle'], ['center 70%', 'Lower part'], ['center 90%', 'Bottom']]

function ImageEditor({ id, value, onChange }: { id: string; value: { src?: string; pos?: string; alt?: string }; onChange: (v: Json) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function upload(file: File) {
    setBusy(true); setErr('')
    const fd = new FormData(); fd.append('file', file)
    try {
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.error || 'The photo could not be uploaded.')
      onChange({ ...value, src: d.src, pos: value.pos || 'center' })
    } catch (e) { setErr((e as Error).message) } finally { setBusy(false) }
  }
  const pos = value.pos || ''
  const known = POSITIONS.some(([p]) => p === pos)
  return (
    <div className="adm-img">
      <div className="adm-img-prev">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value.src ? <img src={value.src} alt="" style={{ objectPosition: pos || 'center' }} /> : <span>No photo</span>}
      </div>
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        <div className="adm-img-actions">
          <button type="button" className="adm-btn adm-btn--small" onClick={() => input.current?.click()} disabled={busy}><Upload size={15} aria-hidden /> {busy ? 'Uploading…' : value.src ? 'Replace photo' : 'Upload photo'}</button>
          {value.src && <button type="button" className="adm-btn adm-btn--small adm-btn--danger" onClick={() => onChange({ ...value, src: '' })}>Remove</button>}
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = '' }} />
        </div>
        {err && <p className="adm-hint" style={{ color: '#8b2323' }}>{err}</p>}
        {value.src && (
          <>
            <div>
              <label className="adm-label" htmlFor={`${id}-pos`} style={{ fontWeight: 500 }}>Which part of the photo to keep visible</label>
              <select id={`${id}-pos`} className="adm-input" value={known ? pos : ''} onChange={(e) => onChange({ ...value, pos: e.target.value })}>
                {!known && <option value="">{pos ? 'Custom' : 'Automatic'}</option>}
                {POSITIONS.map(([p, l]) => <option key={p} value={p}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="adm-label" htmlFor={`${id}-alt`} style={{ fontWeight: 500 }}>Short description of the photo</label>
              <input id={`${id}-alt`} className="adm-input" value={value.alt || ''} onChange={(e) => onChange({ ...value, alt: e.target.value })} placeholder="e.g. Dr. Yussa speaking at a forum" />
              <p className="adm-hint">Read by Google and by blind visitors.</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Mover({ i, n, move, remove, what }: { i: number; n: number; move: (from: number, to: number) => void; remove: () => void; what: string }) {
  return (
    <>
      <button type="button" className="adm-btn adm-btn--small adm-icon" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label={`Move ${what} up`} title="Move up"><ArrowUp size={15} /></button>
      <button type="button" className="adm-btn adm-btn--small adm-icon" onClick={() => move(i, i + 1)} disabled={i === n - 1} aria-label={`Move ${what} down`} title="Move down"><ArrowDown size={15} /></button>
      <button type="button" className="adm-btn adm-btn--small adm-icon adm-btn--danger" onClick={remove} aria-label={`Delete ${what}`} title="Delete"><Trash2 size={15} /></button>
    </>
  )
}
function moved<T>(arr: T[], from: number, to: number) {
  if (to < 0 || to >= arr.length) return arr
  const a = [...arr]; const [x] = a.splice(from, 1); a.splice(to, 0, x); return a
}

function StringsEditor({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="adm-strings">
      {value.map((s, i) => (
        <div key={i} className="adm-string">
          <input className="adm-input" value={s} aria-label={`${label} ${i + 1}`} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
          <Mover i={i} n={value.length} what={label} move={(a, b) => onChange(moved(value, a, b))} remove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <div><button type="button" className="adm-btn adm-btn--small" onClick={() => onChange([...value, ''])}><Plus size={15} aria-hidden /> Add {label}</button></div>
    </div>
  )
}

function ListEditor({ field, path, value, onChange }: { field: Extract<Field, { type: 'list' }>; path: string; value: Json[]; onChange: (path: string, v: Json) => void }) {
  const [open, setOpen] = useState<number | null>(null)
  const single = field.fields.length === 1 && field.fields[0].k === ''
  const title = (it: Json, i: number) => {
    const v = single ? it?.alt : it?.[field.titleKey || 'title'] ?? it?.title
    return (typeof v === 'string' && v.trim()) || `${field.itemLabel[0].toUpperCase()}${field.itemLabel.slice(1)} ${i + 1}`
  }
  const thumb = (it: Json) => (single ? it?.src : it?.image?.src || it?.cover?.src)

  return (
    <div className="adm-list">
      {value.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={i} className="adm-item">
            <div className="adm-item-head">
              <button type="button" className="adm-item-title" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                {isOpen ? <ChevronDown size={17} aria-hidden /> : <ChevronRight size={17} aria-hidden />}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {thumb(it) && <img src={thumb(it)} alt="" style={{ width: 36, height: 28, objectFit: 'cover', borderRadius: 3, flexShrink: 0 }} />}
                <span>{title(it, i)}</span>
              </button>
              <Mover i={i} n={value.length} what={field.itemLabel} move={(a, b) => { onChange(path, moved(value, a, b)); setOpen(isOpen ? b : open) }}
                remove={() => { if (confirm(`Delete "${title(it, i)}"?`)) { onChange(path, value.filter((_, j) => j !== i)); setOpen(null) } }} />
            </div>
            {isOpen && (
              <div className="adm-item-body">
                {field.fields.map((f) => (
                  <FieldEditor key={f.k || 'self'} nested field={f} path={join(`${path}.${i}`, f.k)} value={f.k ? it?.[f.k] : it} onChange={onChange} />
                ))}
                <p style={{ padding: '0.5rem 0' }}><button type="button" className="adm-btn adm-btn--small" onClick={() => setOpen(null)}><X size={14} aria-hidden /> Close</button></p>
              </div>
            )}
          </div>
        )
      })}
      <div><button type="button" className="adm-btn adm-btn--small" onClick={() => { onChange(path, [...value, blankFor(field.fields)]); setOpen(value.length) }}><Plus size={15} aria-hidden /> Add {field.itemLabel}</button></div>
    </div>
  )
}

type Msg = { id: string; form: string; fields: Record<string, string>; createdAt: string; read: boolean }
const nice = (k: string) => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').replace(/^./, (c) => c.toUpperCase())

function Messages({ onUnread }: { onUnread: (n: number) => void }) {
  const [list, setList] = useState<Msg[] | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const load = useCallback(async () => {
    const r = await fetch('/api/admin/messages', { cache: 'no-store' })
    const d = await r.json().catch(() => ({}))
    const m: Msg[] = d.messages || []
    setList(m); onUnread(m.filter((x) => !x.read).length)
  }, [onUnread])
  useEffect(() => { load() }, [load])
  const mark = async (m: Msg, read: boolean) => {
    await fetch('/api/admin/messages', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: m.id, read }) })
    load()
  }
  const remove = async (m: Msg) => {
    if (!confirm('Delete this message?')) return
    await fetch(`/api/admin/messages?id=${encodeURIComponent(m.id)}`, { method: 'DELETE' })
    setOpen(null); load()
  }
  const toggle = (m: Msg) => { const o = open === m.id ? null : m.id; setOpen(o); if (o && !m.read) mark(m, true) }
  return (
    <>
      <div className="adm-panel-head"><div><h1>Messages</h1><p>Everything sent through the website’s forms. If email is set up, each message is also sent to the site’s email address.</p></div></div>
      {!list ? <p>Loading…</p> : list.length === 0 ? <p style={{ color: 'var(--adm-muted)' }}>No messages yet. They appear here as soon as a visitor sends a form.</p> : (
        <div className="adm-list">
          {list.map((m) => {
            const who = m.fields.name || m.fields.fullName || m.fields.email || m.fields.phone || 'Visitor'
            const isOpen = open === m.id
            return (
              <div key={m.id} className="adm-item" style={m.read ? undefined : { borderColor: 'var(--adm-accent)', background: '#fffdf6' }}>
                <div className="adm-item-head">
                  <button type="button" className="adm-item-title" onClick={() => toggle(m)} aria-expanded={isOpen}>
                    {isOpen ? <ChevronDown size={17} aria-hidden /> : <ChevronRight size={17} aria-hidden />}
                    {!m.read && <span className="adm-dot" aria-label="New" />}
                    <span>{who} <small style={{ fontWeight: 400, color: 'var(--adm-muted)' }}>· {nice(m.form)} · {when(m.createdAt)}</small></span>
                  </button>
                </div>
                {isOpen && (
                  <div className="adm-item-body" style={{ paddingTop: '0.75rem' }}>
                    <dl className="adm-msg">
                      {Object.entries(m.fields).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{nice(k)}</dt><dd>{v}</dd></div>)}
                    </dl>
                    <div className="adm-img-actions" style={{ padding: '0.75rem 0' }}>
                      {m.fields.email && <a className="adm-btn adm-btn--small adm-btn--primary" href={`mailto:${m.fields.email}?subject=${encodeURIComponent('Re: your message')}`}><Mail size={15} aria-hidden /> Reply by email</a>}
                      {m.fields.phone && <a className="adm-btn adm-btn--small" href={`tel:${m.fields.phone.replace(/[^\d+]/g, '')}`}><Phone size={15} aria-hidden /> Call</a>}
                      <button type="button" className="adm-btn adm-btn--small" onClick={() => mark(m, !m.read)}>{m.read ? 'Mark as unread' : 'Mark as read'}</button>
                      <button type="button" className="adm-btn adm-btn--small adm-btn--danger" onClick={() => remove(m)}><Trash2 size={15} aria-hidden /> Delete</button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

function Versions({ versions, onRestore }: { versions: Version[]; onRestore: (v: Version) => void }) {
  return (
    <>
      <div className="adm-panel-head"><div><h1>Earlier versions</h1><p>Each time you save, the previous version is kept (the last 30). If something went wrong, load an earlier version, check it, then save.</p></div></div>
      {versions.length === 0 ? <p style={{ color: 'var(--adm-muted)' }}>No earlier versions yet. They appear here after your first saves.</p> : (
        <ul className="adm-versions">
          {versions.map((v) => (
            <li key={v.id}><span>{v.original ? <strong>Original website content (before any edits)</strong> : <>Version from <strong>{when(v.date)}</strong></>}</span><button className="adm-btn adm-btn--small" onClick={() => onRestore(v)}>Load this version</button></li>
          ))}
        </ul>
      )}
    </>
  )
}

// ---------- sign in ----------
function SignIn({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) })
    setBusy(false)
    if (r.ok) return onDone()
    setErr(r.status === 429 ? 'Too many attempts. Wait 15 minutes and try again.' : 'That password isn’t right. Check it and try again.')
  }
  return (
    <div className="adm-login">
      <form onSubmit={submit}>
        <h1>Edit the website</h1>
        <p style={{ color: 'var(--adm-muted)', margin: '0.5rem 0 1.5rem' }}>Enter the admin password.</p>
        {err && <div className="adm-notice adm-notice--error" role="alert">{err}</div>}
        <label className="adm-label" htmlFor="pw">Password</label>
        <input id="pw" type="password" className="adm-input" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" autoFocus required />
        <button className="adm-btn adm-btn--primary" style={{ width: '100%', marginTop: '1.25rem' }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <p style={{ marginTop: '1.25rem', fontSize: '0.9rem' }}><a href="/" style={{ color: 'var(--adm-muted)', textDecoration: 'underline' }}>Back to the website</a></p>
      </form>
    </div>
  )
}

function NotConfigured() {
  return (
    <div className="adm-login">
      <div style={{ background: '#fff', borderRadius: 10, padding: '2rem', maxWidth: 520 }}>
        <h1 style={{ fontFamily: 'var(--adm-serif)', fontSize: '1.5rem', fontWeight: 400 }}>The admin page isn’t switched on yet</h1>
        <p style={{ marginTop: '1rem', color: 'var(--adm-muted)' }}>In Coolify, open this application, go to <strong>Environment Variables</strong> and add <code>ADMIN_PASSWORD</code> with a password of at least 8 characters. Then redeploy and come back to this page.</p>
      </div>
    </div>
  )
}
