'use client'
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { Product } from '@/lib/products'

type WishlistContextType = {
  items: Product[]
  toggle: (product: Product) => void
  isSaved: (id: string) => boolean
  count: number
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([])

  const toggle = useCallback((product: Product) => {
    setItems((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    })
  }, [])

  const isSaved = useCallback((id: string) => items.some((p) => p.id === id), [items])

  return (
    <WishlistContext.Provider value={{ items, toggle, isSaved, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
