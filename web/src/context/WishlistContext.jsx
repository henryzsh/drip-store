import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'drip_wishlist'

const WishlistContext = createContext()

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(readSaved)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  }, [ids])

  const toggle = (id) =>
    setIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])

  return (
    <WishlistContext.Provider value={{ ids, toggle }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)
