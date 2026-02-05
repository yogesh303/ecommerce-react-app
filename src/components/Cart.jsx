// Cart.jsx - Cart page with items and buy now
import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    alert('Proceeding to checkout...');
    // Navigate to checkout page or process order
  };

  if (cartItems.length === 0) {
    return (
      <div className="col-md-10">
        <div className="empty-cart">
          <i className="fa-solid fa-cart-shopping"></i>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <button className="continue-shopping-btn" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="col-md-10">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <button className="clear-cart-btn" onClick={clearCart}>
            <i className="fa-solid fa-trash"></i> Clear Cart
          </button>
        </div>

        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}-${index}`} className="cart-item">
                <img src={item.images[0]} alt={item.name} className="cart-item-image" />
                
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-item-options">
                    Color: {item.selectedColor} | Size: {item.selectedSize}
                  </p>
                  <p className="cart-item-price">${item.price}</p>
                </div>

                <div className="cart-item-quantity">
                  <button onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}>
                    +
                  </button>
                </div>

                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button 
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                >
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              <i className="fa-solid fa-lock"></i> Buy Now
            </button>
            <button className="continue-btn" onClick={() => navigate('/')}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;