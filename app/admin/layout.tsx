import type { Metadata } from 'next'
import './admin.css'

export const metadata: Metadata = { title: 'Edit the website', robots: { index: false, follow: false } }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children
}
