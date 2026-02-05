// ProductCard.jsx - Updated with cart logic
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleCardClick = () => {
    navigate(`/item/${product.id}`);
  };

 // ProductCard.jsx - UPDATED handleAddToCart only
    const handleAddToCart = (e) => {
    e.stopPropagation();
    
    // Add to cart with default quantity of 1
    addToCart(product, product.colors[0].name, product.sizes[0], 1);
    
    // Optional: Show toast notification
    alert('Product added to cart!');
    };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    return stars;
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      {product.discount && (
        <div className="discount-badge card_discount">-{product.discount}%</div>
      )}
      {!product.inStock && (
        <div className="out-of-stock-badge">Out of Stock</div>
      )}
      <div className="product-image-container">
        <img src={product.images[0]} alt={product.name} className="product-image" />
      </div>
      <div className="product-info">
        <div className="product-category">{product.category.split('/')[1]?.trim() || product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <div className="stars">{renderStars(product.rating)}</div>
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="product-price">
          <span className="current-price">${product.price}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice}</span>
          )}
        </div>
        <button className="add-to-cart-btn" onClick={handleAddToCart} disabled={!product.inStock}>
          <i className="fa-solid fa-cart-shopping"></i>
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;