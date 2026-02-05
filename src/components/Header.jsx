// Header.jsx - Make logo reset category
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

export const Header = () => {
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const { setCategory } = useProducts();
  const cartCount = getCartCount();

  const handleLogoClick = () => {
    setCategory('all'); // Reset to all products
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo" onClick={handleLogoClick}>
          <i className="fa-solid fa-shop"></i>
          <span>E-Shop</span>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input type="text" placeholder="Search products..." />
          <button className="search-btn">
            <i className="fa-solid fa-search"></i>
          </button>
        </div>

        {/* Right Side Icons */}
        <div className="header-actions">
          {/* Cart Icon with Badge */}
          <div className="cart-icon-container" onClick={() => navigate('/cart')}>
            <i className="fa-solid fa-cart-shopping"></i>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </div>

          {/* User Icon */}
          <div className="user-icon">
            <i className="fa-solid fa-user"></i>
          </div>
        </div>
      </div>
    </header>
  );
};