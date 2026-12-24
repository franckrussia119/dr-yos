'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Cross, ArrowRight, ShoppingBag, Search, Heart, ChevronDown } from 'lucide-react'
import { useCart } from './CartContext'
import { useWishlist } from './WishlistContext'
import MegaMenu from './MegaMenu'
import SearchOverlay from './SearchOverlay'
import { CATEGORIES } from '@/lib/products'
import { BRAND } from '@/lib/brand'
import AnnouncementBar from './AnnouncementBar'

const LINKS = [
  ['/', 'Home'], ['/about', 'About'], ['/services', 'Services'],
  ['/divisions', 'Our Divisions'], ['/contact', 'Contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileShopOpen, setMobileShopOpen] = useState(false)
  const pathname = usePathname()
  const { itemCount, openCart } = useCart()
  const { count: wishlistCount } = useWishlist()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    fn()
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <div className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <AnnouncementBar />
        <nav className="navbar">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 42, height: 42, background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(46,204,113,0.35)' }}>
              <Cross size={20} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.1rem', color: 'white', letterSpacing: '-0.02em', lineHeight: 1 }}>{BRAND.shortName.toUpperCase()}</p>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{BRAND.name.split(' ').slice(1).join(' ')}</p>
            </div>
          </Link>

          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Link href="/" className="nav-link" style={{ position: 'relative' }}>
              Home
              {pathname === '/' && <motion.div layoutId="navbar-active" transition={{ type: 'spring', stiffness: 380, damping: 32 }} style={{ position: 'absolute', inset: '2px 6px', background: 'rgba(46,204,113,0.15)', borderRadius: 6, zIndex: -1 }} />}
            </Link>

            <div style={{ position: 'relative' }} onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
              <button className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', position: 'relative' }}>
                Shop <ChevronDown size={13} />
                {pathname.startsWith('/store') && <motion.div layoutId="navbar-active" style={{ position: 'absolute', inset: '2px 6px', background: 'rgba(46,204,113,0.15)', borderRadius: 6, zIndex: -1 }} />}
              </button>
              <AnimatePresence>{shopOpen && <MegaMenu onNavigate={() => setShopOpen(false)} />}</AnimatePresence>
            </div>

            {LINKS.slice(1).map(([href, label]) => (
              <Link key={href} href={href} className="nav-link" style={{ position: 'relative' }}>
                {label}
                {pathname === href && <motion.div layoutId="navbar-active" transition={{ type: 'spring', stiffness: 380, damping: 32 }} style={{ position: 'absolute', inset: '2px 6px', background: 'rgba(46,204,113,0.15)', borderRadius: 6, zIndex: -1 }} />}
              </Link>
            ))}

            <button aria-label="Search" onClick={() => setSearchOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: '0.4rem', display: 'flex', marginLeft: '0.5rem' }}>
              <Search size={19} />
            </button>
            <Link href="/wishlist" aria-label="Wishlist" style={{ position: 'relative', color: 'white', padding: '0.4rem', display: 'flex' }}>
              <Heart size={19} />
              {wishlistCount > 0 && <span style={{ position: 'absolute', top: -2, right: -2, background: '#e74c3c', color: 'white', fontSize: '0.6rem', fontWeight: 800, width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{wishlistCount}</span>}
            </Link>
            <button onClick={openCart} aria-label="Open cart" style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: 'white', display: 'flex', padding: '0.4rem' }}>
              <ShoppingBag size={19} />
              {itemCount > 0 && <span style={{ position: 'absolute', top: -2, right: -2, background: 'var(--primary)', color: 'white', fontSize: '0.6rem', fontWeight: 800, width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{itemCount}</span>}
            </button>
            <Link href="/quote" className="cta-btn" style={{ marginLeft: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              Get a Quote <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="mobile-cart-toggle">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', display: 'none', padding: '0.4rem' }}>
              <Search size={19} />
            </button>
            <button onClick={openCart} aria-label="Open cart" style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: 'white', display: 'none', padding: '0.4rem' }}>
              <ShoppingBag size={19} />
              {itemCount > 0 && <span style={{ position: 'absolute', top: -2, right: -2, background: 'var(--primary)', color: 'white', fontSize: '0.6rem', fontWeight: 800, width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{itemCount}</span>}
            </button>
            <button className="mobile-toggle" onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{ position: 'fixed', top: '106px', left: 0, right: 0, background: 'rgba(6,16,32,0.98)', zIndex: 999, overflow: 'hidden', maxHeight: '80vh', overflowY: 'auto' }}
          >
            <div style={{ padding: '1rem 5%' }}>
              <Link href="/" style={{ display: 'block', padding: '0.75rem 0', color: 'white', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', letterSpacing: '0.08em' }}>Home</Link>

              <button onClick={() => setMobileShopOpen(!mobileShopOpen)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0', background: 'none', border: 'none', color: 'white', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', letterSpacing: '0.08em', cursor: 'pointer' }}>
                Shop <ChevronDown size={16} style={{ transform: mobileShopOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>
              <AnimatePresence>
                {mobileShopOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden', paddingLeft: '1rem' }}>
                    {CATEGORIES.map((cat) => (
                      <Link key={cat.id} href={`/store?category=${cat.id}`} style={{ display: 'block', padding: '0.6rem 0', color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{cat.label}</Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {LINKS.slice(1).map(([h, l]) => (
                <Link key={h} href={h} style={{ display: 'block', padding: '0.75rem 0', color: 'white', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', letterSpacing: '0.08em' }}>{l}</Link>
              ))}
              <Link href="/wishlist" style={{ display: 'block', padding: '0.75rem 0', color: 'white', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', letterSpacing: '0.08em' }}>Wishlist {wishlistCount > 0 && `(${wishlistCount})`}</Link>
              <Link href="/quote" style={{ display: 'block', padding: '0.75rem 0', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.08em' }}>Get a Quote</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
