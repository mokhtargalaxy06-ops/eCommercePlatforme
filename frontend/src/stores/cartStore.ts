import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product, ProductVariant } from '../types/api'

type CartState = {
  items: CartItem[]
  add: (product: Product, variant?: ProductVariant | null) => void
  remove: (id: string) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (product, variant = null) =>
        set((state) => {
          const id = `${product.id}:${variant?.id ?? 'default'}`
          const existing = state.items.find((item) => item.id === id)
          const unitPrice = variant?.price_cents ?? product.price_cents

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === id
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                      line_total_cents: unitPrice * (item.quantity + 1),
                    }
                  : item,
              ),
            }
          }

          return {
            items: [
              ...state.items,
              {
                id,
                product,
                variant,
                quantity: 1,
                unit_price_cents: unitPrice,
                line_total_cents: unitPrice,
              },
            ],
          }
        }),
      remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'commerce_cart' },
  ),
)
