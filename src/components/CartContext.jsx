import React, { createContext, useContext, useEffect, useState } from 'react'
import products from '../backend/models/products'

const CartContext = createContext(null)

export function useCart(){
  return useContext(CartContext)
}

export function CartProvider({ children }){
  const [cart, setCart] = useState(() => {
    try{
      const s = localStorage.getItem('cart')
      return s ? JSON.parse(s) : {}
    }catch(e){
      return {}
    }
  })

  useEffect(() => {
    try{ localStorage.setItem('cart', JSON.stringify(cart)) }catch(e){}
  }, [cart])

  const addItem = (id, qty = 1) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + qty }))
  }

  const removeItem = (id) => {
    setCart(prev => { const c = { ...prev }; delete c[id]; return c })
  }

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id)
    setCart(prev => ({ ...prev, [id]: qty }))
  }

  const clear = () => setCart({})

  const items = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(x => x.id === id)
    return p ? { ...p, quantity: qty } : null
  }).filter(Boolean)

  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, items, subtotal, addItem, removeItem, updateQty, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
