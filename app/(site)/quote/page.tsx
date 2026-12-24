import type { Metadata } from 'next'
import QuoteView from '@/components/QuoteView'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { quote } = getContent()
  return { title: quote.title, description: quote.text }
}

export default function Quote() {
  const { quote, services } = getContent()
  return <QuoteView q={quote} services={services.items.map((s) => s.title).filter(Boolean)} />
}
