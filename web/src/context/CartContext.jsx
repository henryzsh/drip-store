import { createContext, useState, useEffect, useMemo, useContext } from 'react';
import { getActivePrice } from '@/utils/money';
import { getItemKey } from '@/utils/cart';
import { isValidCoupon } from '@/utils/cart/coupon';
import { useProducts } from '@/hooks/shop/useProducts';

const STORAGE_KEY = 'meu_carrinho'
const COUPON_KEY = 'meu_cupom'
// o mesmo limite por item da API
const MAX_QTY = 10

const addOne = (item) => ({ ...item, qty: Math.min((item.qty || 1) + 1, MAX_QTY) })

// preço, imagem e nomes de campo podem ter mudado desde que o carrinho foi salvo
function refreshItem(item, products) {
  const product = products.find(({ id }) => id === item.id)
  return product ? { ...item, ...product } : item
}

export const CartContext = createContext()

export function CartProvider({ children }) {

  const { products } = useProducts()

  const [savedItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved).map((item) => ({ ...item, qty: Math.min(item.qty || 1, MAX_QTY) }))
      } catch {
        return []
      }
    }
    return []
  })

  const [coupon, setCoupon] = useState(() => {
    const saved = localStorage.getItem(COUPON_KEY)
    return isValidCoupon(saved) ? saved : ''
  })

  const cartItems = useMemo(() =>
    savedItems.map((item) => refreshItem(item, products)),
    [savedItems, products])

  const total = useMemo(() =>
    cartItems.reduce((sum, item) =>
      sum + getActivePrice(item.price, item.priceDiscount) * (item.qty || 1), 0
    ), [cartItems])

  const totalQty = useMemo(() =>
    cartItems.reduce((acc, { qty = 1 }) => acc + qty, 0),
    [cartItems])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems))
  }, [savedItems])

  useEffect(() => {
    if (coupon) localStorage.setItem(COUPON_KEY, coupon)
    else localStorage.removeItem(COUPON_KEY)
  }, [coupon])

  const addToCart = (product) => {
    setCartItems((prev) => {
      const key = getItemKey(product)
      const exists = prev.some((item) => getItemKey(item) === key)
      if (exists) {
        return prev.map((item) =>
          getItemKey(item) === key
            ? addOne(item)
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
          ? addOne(item)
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

  const clearCart = () => {
    setCartItems([])
    setCoupon('')
  }

  const applyCoupon = (code) => {
    const valid = isValidCoupon(code)
    setCoupon(valid ? code.trim().toUpperCase() : '')
    return valid
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart, coupon, applyCoupon, total, totalQty }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
