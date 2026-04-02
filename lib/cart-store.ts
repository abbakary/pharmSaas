'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem, Cart } from './types';

interface CartStore extends Cart {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

const DELIVERY_FEE = 3.99;
const FREE_DELIVERY_THRESHOLD = 50;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      subtotal: 0,
      deliveryFee: 0,
      total: 0,

      addItem: (product: Product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.product.id === product.id);

          let newItems: CartItem[];
          if (existingItem) {
            newItems = state.items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            newItems = [...state.items, { product, quantity }];
          }

          const subtotal = newItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          );
          const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

          return {
            items: newItems,
            subtotal,
            deliveryFee,
            total: subtotal + deliveryFee,
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.product.id !== productId);
          const subtotal = newItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          );
          const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

          return {
            items: newItems,
            subtotal,
            deliveryFee,
            total: subtotal + deliveryFee,
          };
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => {
          const newItems = state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          );
          const subtotal = newItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          );
          const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

          return {
            items: newItems,
            subtotal,
            deliveryFee,
            total: subtotal + deliveryFee,
          };
        });
      },

      clearCart: () => {
        set({ items: [], subtotal: 0, deliveryFee: 0, total: 0 });
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'pharmacy-cart',
    }
  )
);
