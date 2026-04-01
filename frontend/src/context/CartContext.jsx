import { createContext, useState, useEffect, useMemo, useContext } from 'react';
import { getActivePrice } from '@/utils/money';

const STORAGE_KEY = 'meu_carrinho'

export const CartContext = createContext()

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return []
      }
    }
    return []
  })

  const total = useMemo(() =>
    cartItems.reduce((sum, item) =>
      sum + getActivePrice(item.price, item.price2) * (item.qty || 1), 0
    ), [cartItems])

  const totalQty = useMemo(() =>
    cartItems.reduce((acc, { qty = 1 }) => acc + qty, 0),
    [cartItems])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: (item.qty || 1) + 1 }
            : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: (item.qty || 1) + 1 }
          : item
      )
    );
  }

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max((item.qty || 1) - 1, 1) }
          : item
      )
    );
  }

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => setCartItems([])

  return (
    <CartContext.Provider value={{ cartItems, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart, total, totalQty }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)