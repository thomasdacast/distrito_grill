import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('distrito_grill_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('distrito_grill_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1, notes = '') => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id && item.notes === notes);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id && item.notes === notes 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, notes }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId, notes = '') => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.notes === notes)));
  };

  const updateQuantity = (productId, notes, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId && item.notes === notes) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const toggleCart = () => setIsCartOpen(prev => !prev);

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      toggleCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
