import type { Metadata } from 'next'
import ContactView from '@/components/ContactView'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Contact Us' }

export default function Contact() {
  const { contact, site } = getContent()
  return <ContactView c={contact} site={site} />
}
