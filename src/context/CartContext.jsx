// CartContext.jsx - UPDATED
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add item to cart with quantity
  const addToCart = (product, selectedColor = null, selectedSize = null, quantity = 1) => {
    const color = selectedColor || product.colors[0]?.name;
    const size = selectedSize || product.sizes[0];

    const existingItemIndex = cartItems.findIndex(
      item => 
        item.id === product.id && 
        item.selectedColor === color && 
        item.selectedSize === size
    );

    if (existingItemIndex !== -1) {
      // Item exists, update quantity
      const updatedCart = [...cartItems];
      updatedCart[existingItemIndex].quantity += quantity;
      setCartItems(updatedCart);
    } else {
      // Add new item with quantity
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: quantity,
          selectedColor: color,
          selectedSize: size
        }
      ]);
    }
  };

  // Remove item from cart
  const removeFromCart = (productId, selectedColor, selectedSize) => {
    setCartItems(
      cartItems.filter(
        item => !(
          item.id === productId && 
          item.selectedColor === selectedColor && 
          item.selectedSize === selectedSize
        )
      )
    );
  };

  // Update quantity
  const updateQuantity = (productId, selectedColor, selectedSize, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedColor, selectedSize);
      return;
    }

    setCartItems(
      cartItems.map(item =>
        item.id === productId && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Get cart total
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Get cart count
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;