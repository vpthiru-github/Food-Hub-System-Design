import React, { createContext, useState, useCallback } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({
    items: [],
    restaurant: null,
    subtotal: 0,
    deliveryCharge: 50,
    tax: 0,
    total: 0
  });

  const addItem = useCallback((item) => {
    setCart(prev => {
      const existingItem = prev.items.find(i => i._id === item._id);
      if (existingItem) {
        return {
          ...prev,
          items: prev.items.map(i =>
            i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
          )
        };
      }
      return {
        ...prev,
        restaurant: prev.restaurant || item.restaurant,
        items: [...prev.items, { ...item, quantity: 1 }]
      };
    });
  }, []);

  const removeItem = useCallback((itemId) => {
    setCart(prev => ({
      ...prev,
      items: prev.items.filter(i => i._id !== itemId)
    }));
  }, []);

  const updateQuantity = useCallback((itemId, quantity) => {
    setCart(prev => ({
      ...prev,
      items: prev.items.map(i =>
        i._id === itemId ? { ...i, quantity } : i
      ).filter(i => i.quantity > 0)
    }));
  }, []);

  const clearCart = useCallback(() => {
    setCart({
      items: [],
      restaurant: null,
      subtotal: 0,
      deliveryCharge: 50,
      tax: 0,
      total: 0
    });
  }, []);

  const value = {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    itemCount: cart.items.length,
    subtotal: cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
