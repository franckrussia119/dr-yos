import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import CatalogSync from '@/components/CatalogSync'
import { CartProvider } from '@/components/CartContext'
import { WishlistProvider } from '@/components/WishlistContext'
import { getContent } from '@/cms/store'
import { getCatalog } from '@/lib/catalog'
import { applyCatalog } from '@/lib/products'
import { applySite } from '@/lib/brand'

export const dynamic = 'force-dynamic'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site, orders } = getContent()
  const siteData = { ...site, orderNote: orders.note, orderSuccess: orders.success }
  const catalog = getCatalog()
  // Server copy of the catalog and site details, for this request.
  applyCatalog(catalog)
  applySite(siteData)
  return (
    <CatalogSync catalog={catalog} site={siteData}>
      <WishlistProvider>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
              style={{ position: 'fixed', left: 20, bottom: 20, zIndex: 900, width: 54, height: 54, borderRadius: '50%', background: '#1fb855', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', fontWeight: 800, fontSize: 13 }}>WA</a>
          )}
        </CartProvider>
      </WishlistProvider>
    </CatalogSync>
  )
}
