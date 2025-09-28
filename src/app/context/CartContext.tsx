'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { CartItem, Product } from '../../types'


type CartContextType = {
items: CartItem[]
addToCart: (product: Product, qty?: number) => void
removeFromCart: (productId: string) => void
updateQuantity: (productId: string, qty: number) => void
clearCart: () => void
total: number
}


const CartContext = createContext<CartContextType | undefined>(undefined)
export const useCart = () => { const ctx = useContext(CartContext); if (!ctx) throw new Error('useCart must be used within CartProvider'); return ctx }


export function CartProvider({ children }: { children: ReactNode }) {
const [items, setItems] = useState<CartItem[]>([])
useEffect(() => { try { const raw = localStorage.getItem('cart'); if (raw) setItems(JSON.parse(raw)) } catch {} }, [])
useEffect(() => { localStorage.setItem('cart', JSON.stringify(items)) }, [items])


const addToCart = (product: Product, qty = 1) => {
setItems(prev => {
const found = prev.find(p => p.product.id === product.id)
if (found) return prev.map(p => p.product.id === product.id ? { ...p, quantity: p.quantity + qty } : p)
return [...prev, { product, quantity: qty }]
})
}
const removeFromCart = (productId: string) => setItems(prev => prev.filter(p => p.product.id !== productId))
const updateQuantity = (productId: string, qty: number) => { if (qty <= 0) return removeFromCart(productId); setItems(prev => prev.map(p => p.product.id === productId ? { ...p, quantity: qty } : p)) }
const clearCart = () => setItems([])
const total = items.reduce((s, it) => s + it.product.price * it.quantity, 0)


return <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total }}>{children}</CartContext.Provider>
}