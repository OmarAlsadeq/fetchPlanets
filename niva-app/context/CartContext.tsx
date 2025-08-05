// context/CartContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Deal interface matching your Prisma model
export interface Deal {
  id: string;
  title: string;
  description: string;
  price: string;
  tags: string[];
  boosted: boolean;
}

// CartItem extends Deal with a quantity
export interface CartItem extends Deal {
  quantity: number;
}

// Context value interface
interface CartContextValue {
  cart: CartItem[];
  addToCart: (deal: Deal) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

// Create the context
const CartContext = createContext<CartContextValue | undefined>(undefined);

// Provider component to wrap the app
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Load initial state from localStorage
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage on every change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Add a deal to the cart
  const addToCart = (deal: Deal) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === deal.id);
      if (exists) {
        // If exists, increment quantity
        return prev.map(item =>
          item.id === deal.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Else, add new item with quantity 1
      return [...prev, { ...deal, quantity: 1 }];
    });
  };

  // Remove an item entirely
  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to access cart context
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
