// Sends a form to /api/forms from the browser. Used by the site's contact and
// quote forms; the message lands in the admin page's inbox.

export type FormResult = { ok: boolean; message?: string; errors?: Record<string, string> }

export async function sendForm(form: string, fields: Record<string, string | number | boolean | undefined>, honeypot = ''): Promise<FormResult> {
  try {
    const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined && v !== ''))
    const r = await fetch('/api/forms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ form, fields: clean, company_website: honeypot }) })
    const d = await r.json().catch(() => ({}))
    if (r.ok) return { ok: true }
    if (r.status === 422) return { ok: false, errors: d.errors, message: Object.values(d.errors || {})[0] as string || 'Check the form and try again.' }
    if (r.status === 429) return { ok: false, message: 'Too many messages in a short time. Wait a few minutes and try again.' }
    return { ok: false, message: 'The message could not be sent. Try again, or contact us directly by email or phone.' }
  } catch {
    return { ok: false, message: 'No connection. Check your internet and try again.' }
  }
}
