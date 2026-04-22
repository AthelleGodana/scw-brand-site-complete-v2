import React, { createContext, useState, useEffect } from 'react';
import { cartAPI } from '../utils/api';
import { useAuth } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await cartAPI.get();
      setCart(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1, customization = null) => {
    try {
      setError(null);
      const data = await cartAPI.add(productId, quantity, customization);
      setCart(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeFromCart = async (itemIndex) => {
    try {
      setError(null);
      const data = await cartAPI.remove(itemIndex);
      setCart(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateCartItem = async (itemIndex, quantity) => {
    try {
      setError(null);
      const data = await cartAPI.update(itemIndex, quantity);
      setCart(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const clearCart = async () => {
    try {
      setError(null);
      const data = await cartAPI.clear();
      setCart(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const getCartTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      return total + (item.productId?.price || 0) * item.quantity;
    }, 0);
  };

  const getCartItemCount = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateCartItem,
        clearCart,
        fetchCart,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
