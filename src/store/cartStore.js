import { create } from 'zustand'
import * as cartService from '../services/cartService'

export const useCartStore = create((set, get) => ({
  items:   [],
  loading: false,

  async fetchCart() {
    set({ loading: true })
    try {
      const { data } = await cartService.getCart()
      set({ items: data.items })
    } finally {
      set({ loading: false })
    }
  },

  async addItem(productId, quantity = 1) {
    const { data } = await cartService.addToCart(productId, quantity)
    set({ items: data.items })
  },

  async updateItem(productId, quantity) {
    const { data } = await cartService.updateCartItem(productId, quantity)
    set({ items: data.items })
  },

  async removeItem(productId) {
    const { data } = await cartService.removeFromCart(productId)
    set({ items: data.items })
  },

  async clearCart() {
    await cartService.clearCart()
    set({ items: [] })
  },

  reset:     () => set({ items: [] }),
  total:     () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
  itemCount: () => get().items.reduce((s, i) => s + i.quantity, 0),
}))