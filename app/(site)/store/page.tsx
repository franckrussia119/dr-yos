'use client'
import { Suspense, useState, useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ShieldCheck, Stethoscope, SlidersHorizontal, X, ChevronRight } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import ProductCard from '@/components/ProductCard'
import ProgramCard from '@/components/ProgramCard'
import QuickViewModal from '@/components/QuickViewModal'
import { CATEGORIES, PRODUCTS, type Product, type CategoryId } from '@/lib/products'

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc'
const SORT_LABELS: Record<SortOption, string> = { featured: 'Featured', newest: 'Newest', 'price-asc': 'Price: Low to High', 'price-desc': 'Price: High to Low' }
const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under 5,000 XAF', min: 0, max: 5000 },
  { label: '5,000 – 15,000 XAF', min: 5000, max: 15000 },
  { label: '15,000 – 30,000 XAF', min: 15000, max: 30000 },
  { label: 'Over 30,000 XAF', min: 30000, max: Infinity },
]

function FilterSidebar({ active, setActive, priceIdx, setPriceIdx, inStockOnly, setInStockOnly }: any) {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button onClick={() => setActive('all')} style={{ textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: active === 'all' ? 'var(--primary-dark)' : 'var(--muted)', fontWeight: active === 'all' ? 700 : 400, fontSize: '0.85rem', padding: '0.2rem 0' }}>All Products</button>
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setActive(cat.id)} style={{ textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: active === cat.id ? 'var(--primary-dark)' : 'var(--muted)', fontWeight: active === cat.id ? 700 : 400, fontSize: '0.85rem', padding: '0.2rem 0' }}>{cat.label}</button>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Price Range</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {PRICE_RANGES.map((r, i) => (
            <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--muted)', cursor: 'pointer' }}>
              <input type="radio" name="price" checked={priceIdx === i} onChange={() => setPriceIdx(i)} style={{ accentColor: 'var(--primary)' }} />
              {r.label}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Availability</h4>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--muted)', cursor: 'pointer' }}>
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} style={{ accentColor: 'var(--primary)' }} />
          In Stock Only
        </label>
      </div>
    </div>
  )
}

function StoreContent() {
  const searchParams = useSearchParams()
  const initialCategory = (searchParams.get('category') as CategoryId | null) || 'all'
  const [active, setActive] = useState<CategoryId | 'all'>(initialCategory)
  const [sort, setSort] = useState<SortOption>('featured')
  const [priceIdx, setPriceIdx] = useState(0)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [quickView, setQuickView] = useState<Product | null>(null)

  const activeCategory = active === 'all' ? null : CATEGORIES.find((c) => c.id === active)!
  const range = PRICE_RANGES[priceIdx]

  const filtered = useMemo(() => {
    let list = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)
    list = list.filter((p) => {
      const price = p.salePriceXAF ?? p.priceXAF
      return price >= range.min && price <= range.max
    })
    if (inStockOnly) list = list.filter((p) => p.inStock)
    const sorted = [...list]
    if (sort === 'newest') sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    if (sort === 'price-asc') sorted.sort((a, b) => (a.salePriceXAF ?? a.priceXAF) - (b.salePriceXAF ?? b.priceXAF))
    if (sort === 'price-desc') sorted.sort((a, b) => (b.salePriceXAF ?? b.priceXAF) - (a.salePriceXAF ?? a.priceXAF))
    if (sort === 'featured') sorted.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    return sorted
  }, [active, range, inStockOnly, sort])

  const products = filtered.filter((p) => p.type === 'product')
  const programs = filtered.filter((p) => p.type === 'program')

  return (
    <>
      <div style={{ paddingTop: '106px', background: 'linear-gradient(135deg, #061020, #0a2040)', padding: '6rem 5% 3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 80% 20%, rgba(46,204,113,0.1) 0%, transparent 55%)' }} />
        <SectionReveal style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <ChevronRight size={13} />
            <span style={{ color: 'white' }}>{activeCategory ? activeCategory.label : 'Shop'}</span>
          </div>
          <span className="section-tag">Shop Dryoss Pharma</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'white', marginBottom: '0.75rem' }}>{activeCategory ? activeCategory.label : 'Our Store'}</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '620px', lineHeight: 1.7 }}>{activeCategory ? activeCategory.tagline : 'Medicines, supplements, fitness and wellness products, plus guided programs with real doctor accompaniment.'}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}><ShieldCheck size={16} color="var(--primary)" /> Pharmacist-verified products</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}><Stethoscope size={16} color="var(--primary)" /> Doctor accompaniment available</div>
          </div>
        </SectionReveal>
      </div>

      <section style={{ padding: '3rem 5% 6rem', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '220px 1fr', gap: '3rem' }}>
          <aside className="filter-sidebar">
            <FilterSidebar active={active} setActive={setActive} priceIdx={priceIdx} setPriceIdx={setPriceIdx} inStockOnly={inStockOnly} setInStockOnly={setInStockOnly} />
          </aside>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="mobile-filter-toggle" onClick={() => setMobileFiltersOpen(true)} style={{ display: 'none', alignItems: 'center', gap: '0.4rem', background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '0.55rem 1rem', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
                  <SlidersHorizontal size={14} /> Filters
                </button>
                <div style={{ position: 'relative' }}>
                  <button onClick={() => setSortOpen(!sortOpen)} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '0.55rem 1rem', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', minWidth: 180, textAlign: 'left' }}>
                    Sort: {SORT_LABELS[sort]}
                  </button>
                  <AnimatePresence>
                    {sortOpen && (
                      <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ position: 'absolute', top: '110%', right: 0, background: 'white', border: '1px solid var(--border)', borderRadius: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 20, minWidth: 200 }}>
                        {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                          <button key={key} onClick={() => { setSort(key); setSortOpen(false) }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.65rem 1rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.82rem', color: sort === key ? 'var(--primary-dark)' : 'var(--text)', fontWeight: sort === key ? 700 : 400 }}>
                            {SORT_LABELS[key]}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '3rem 0' }}>No products match these filters.</p>
            ) : (
              <>
                {programs.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: products.length > 0 ? '3rem' : 0 }}>
                    {programs.map((p) => <ProgramCard key={p.id} product={p} />)}
                  </div>
                )}
                {products.length > 0 && (
                  <motion.div key={active + sort + priceIdx + String(inStockOnly)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
                    {products.map((p) => <ProductCard key={p.id} product={p} onQuickView={setQuickView} />)}
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileFiltersOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(6,16,32,0.6)', zIndex: 2000 }} />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 32 }} style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: 'min(320px, 85vw)', background: 'white', zIndex: 2001, padding: '1.5rem', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={22} /></button>
              </div>
              <FilterSidebar active={active} setActive={(v: any) => { setActive(v); setMobileFiltersOpen(false) }} priceIdx={priceIdx} setPriceIdx={setPriceIdx} inStockOnly={inStockOnly} setInStockOnly={setInStockOnly} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  )
}

export default function Store() {
  return (
    <Suspense fallback={<div style={{ paddingTop: '106px', minHeight: '60vh' }} />}>
      <StoreContent />
    </Suspense>
  )
}
