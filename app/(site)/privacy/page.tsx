import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function Page() {
  const { legal, site } = getContent()
  return (
    <section style={{ padding: 'calc(106px + 4rem) 5% 6rem', background: 'white' }}>
      <SectionReveal style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '2.2rem', color: '#061020', marginBottom: '1.5rem' }}>Privacy Policy</h1>
        {legal.privacy.filter(Boolean).map((p, i) => <p key={i} style={{ color: '#5b6474', lineHeight: 1.85, marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>{p}</p>)}
        {site.email && <p style={{ color: '#5b6474', lineHeight: 1.85 }}>Questions: <a href={`mailto:${site.email}`} style={{ color: 'var(--primary-dark)' }}>{site.email}</a></p>}
      </SectionReveal>
    </section>
  )
}
