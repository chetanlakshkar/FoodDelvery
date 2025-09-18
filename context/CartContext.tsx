import React, { createContext, useState } from 'react';

export const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) {
        return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const found = prev.find(p => p.id === id);
      if (!found) return prev;
      if (found.qty > 1) {
        return prev.map(p => p.id === id ? { ...p, qty: p.qty - 1 } : p);
      }
      return prev.filter(p => p.id !== id);
    });
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};
