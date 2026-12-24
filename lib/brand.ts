// Central brand configuration. Changing these values re-themes the entire
// site — colors are wired to CSS variables in globals.css, and nav/footer
// read the name/tagline from here. This is the single file to edit to
// rebrand the whole system for a different business.
export const BRAND = {
  whatsapp: '',
  orderNote: 'No payment collected online. Our team confirms details and payment with you directly.',
  orderSuccess: 'Our team will contact you within 24 hours to confirm your order and arrange payment and delivery.',
  address: '',
  social: { facebook: '', instagram: '', linkedin: '', x: '', youtube: '' } as Record<string, string>,
  name: 'Dryoss Pharma',
  shortName: 'Dryoss',
  tagline: 'Your Complete Health Partner',
  industry: 'Healthcare & Pharmaceuticals',
  description: 'Pharmaceutical manufacturing, medical supplies, nutrition specialists and health coaching — one trusted health ecosystem.',
  email: 'info@dryoss-pharma.com',
  phone: '+237 650 000 000',
  hours: 'Monday to Saturday: 8am to 8pm',
  locations: 'Cameroon | Russia | Europe',
  colors: {
    primary: '#2ecc71',
    primaryDark: '#16a34a',
    secondary: '#061020',
    accent: '#f39c12',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0',
  },
  announcement: 'FREE DELIVERY ON ORDERS OVER 25,000 XAF — SAME-DAY DELIVERY IN MAJOR CITIES',
}

export type SiteData = Partial<Omit<typeof BRAND, 'colors'>>

/** Applies the details edited in the admin page (server and browser). */
export function applySite(d: SiteData) {
  Object.assign(BRAND, d)
}
