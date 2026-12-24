// Shared types of the admin kit. The site defines its content in
// content/defaults.ts and the admin forms in content/schema.ts.

export type Img = { src: string; pos?: string; alt?: string }

export type Field =
  | { k: string; label: string; type: 'text' | 'textarea' | 'url' | 'email'; hint?: string }
  | { k: string; label: string; type: 'image'; hint?: string }
  | { k: string; label: string; type: 'strings'; hint?: string; itemLabel?: string }
  | { k: string; label: string; type: 'list'; hint?: string; itemLabel: string; titleKey?: string; fields: Field[] }

export type Section = { id: string; label: string; intro?: string; page?: string; fields: Field[] }

// Field helpers for content/schema.ts
export const img = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'image', hint })
export const text = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'text', hint })
export const area = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'textarea', hint })
export const url = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'url', hint })
export const email = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'email', hint })
export const strings = (k: string, label: string, itemLabel = 'item', hint?: string): Field => ({ k, label, type: 'strings', itemLabel, hint })
export const list = (k: string, label: string, itemLabel: string, fields: Field[], opts: { hint?: string; titleKey?: string } = {}): Field => ({ k, label, type: 'list', itemLabel, fields, ...opts })
/** Prefixes the keys of a group of fields, e.g. at('home.hero', [...]) */
export const at = (prefix: string, fields: Field[]): Field[] => fields.map((f) => ({ ...f, k: f.k ? `${prefix}.${f.k}` : prefix }))
