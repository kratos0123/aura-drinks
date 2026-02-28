'use client';
// components/CartProvider.tsx
import {
  createContext, useContext, useEffect, useReducer, ReactNode
} from 'react';
import type { CartItem, Drink } from '@/lib/types';

// ─── Types ─────────────────────────────────────────────────────────────────
type Action =
  | { type: 'ADD'; drink: Drink }
  | { type: 'REMOVE'; id: string }
  | { type: 'UPDATE_QTY'; id: string; qty: number }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; items: CartItem[] };

interface CartCtx {
  items: CartItem[];
  add: (drink: Drink) => void;
  remove: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
  total: number;
}

// ─── Reducer ────────────────────────────────────────────────────────────────
function cartReducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'HYDRATE': return action.items;
    case 'ADD': {
      const exists = state.find(i => i.drink.id === action.drink.id);
      if (exists) return state.map(i =>
        i.drink.id === action.drink.id ? { ...i, quantity: i.quantity + 1 } : i
      );
      return [...state, { drink: action.drink, quantity: 1 }];
    }
    case 'REMOVE':
      return state.filter(i => i.drink.id !== action.id);
    case 'UPDATE_QTY':
      if (action.qty <= 0) return state.filter(i => i.drink.id !== action.id);
      return state.map(i =>
        i.drink.id === action.id ? { ...i, quantity: action.qty } : i
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

// ─── Context ────────────────────────────────────────────────────────────────
const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('aura-cart');
      if (stored) dispatch({ type: 'HYDRATE', items: JSON.parse(stored) });
    } catch {}
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem('aura-cart', JSON.stringify(items));
  }, [items]);

  const total = items.reduce((s, i) => s + i.drink.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      add: (drink) => dispatch({ type: 'ADD', drink }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      updateQty: (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty }),
      clear: () => dispatch({ type: 'CLEAR' }),
      total,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}
