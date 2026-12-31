import { createContext, useState, useEffect, useMemo, useContext } from 'react';
import { getActivePrice } from '@/utils/money';
import { getItemKey } from '@/utils/cart';
import { productsData } from '@/data/productsData';

const STORAGE_KEY = 'meu_carrinho'

// o endereço das imagens muda a cada build, então a imagem salva pode não existir mais
function refreshImage(item) {
  const product = productsData.find(({ id }) => id === item.id)
  return product ? { ...item, image: product.image } : item
}

export const CartContext = createContext()

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved).map(refreshImage)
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
      const key = getItemKey(product)
      const exists = prev.some((item) => getItemKey(item) === key)
      if (exists) {
        return prev.map((item) =>
          getItemKey(item) === key
            ? { ...item, qty: (item.qty || 1) + 1 }
            : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const increaseQty = (key) => {
    setCartItems((prev) =>
      prev.map((item) =>
        getItemKey(item) === key
          ? { ...item, qty: (item.qty || 1) + 1 }
          : item
      )
    );
  }

  const decreaseQty = (key) => {
    setCartItems((prev) =>
      prev.map((item) =>
        getItemKey(item) === key
          ? { ...item, qty: Math.max((item.qty || 1) - 1, 1) }
          : item
      )
    );
  }

  const removeFromCart = (key) => {
    setCartItems((prev) => prev.filter((item) => getItemKey(item) !== key))
  }

  const clearCart = () => setCartItems([])

  return (
    <CartContext.Provider value={{ cartItems, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart, total, totalQty }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)