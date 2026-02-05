// Item.jsx
import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useParams, useNavigate } from 'react-router-dom';

export const Item = () => {
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const productData = getProductById(id || 1);
    setProduct(productData);
    // Reset states when product changes
    setSelectedImage(0);
    setSelectedColor(0);
    setSelectedSize(0);
    setQuantity(1);
  }, [id, getProductById]);

  if (!product) {
    return (
      <div className="col-md-10">
        <div className="loading">
          <i className="fa-solid fa-spinner fa-spin"></i>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      setQuantity(quantity + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
  const selectedColorName = product.colors[selectedColor].name;
  const selectedSizeName = product.sizes[selectedSize];

  // Add to cart with quantity parameter
  addToCart(product, selectedColorName, selectedSizeName, quantity);

  // Show success message
  alert(`${quantity} item(s) added to cart!`);
  
  // Optional: Reset quantity to 1 after adding
  setQuantity(1);
};

  const handleBuyNow = () => {
  const selectedColorName = product.colors[selectedColor].name;
  const selectedSizeName = product.sizes[selectedSize];

  // Add to cart with quantity
  addToCart(product, selectedColorName, selectedSizeName, quantity);

  // Navigate to cart page
  navigate('/cart');
};

  return (
    <div className="item-container col-md-10">
      <div className="item-content">
        {/* Left Side - Product Images */}
        <div className="item-images">
          {/* Thumbnail Images */}
          <div className="thumbnail-list">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`thumb ${index + 1}`}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="main-image">
            <img src={product.images[selectedImage]} alt={product.name} />
          </div>
        </div>

        {/* Right Side - Product Info */}
        <div className="item-details">
          {/* Product Category */}
          <div className="product-category">{product.category}</div>

          {/* Product Name */}
          <h1 className="product-name single_item">{product.name}</h1>

          {/* Rating */}
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i} 
                  className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-text">({product.rating})</span>
            <span className="review-count">{product.reviews} Reviews</span>
          </div>

          {/* Price */}
          <div className="product-price">
            <span className="current-price">${product.price}</span>
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice}</span>
            )}
            {product.discount && (
              <span className="discount-badge">Save {product.discount}%</span>
            )}
          </div>

          {/* Stock Status */}
          <div className={`stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
            <i className={`fa-solid ${product.inStock ? 'fa-circle-check' : 'fa-circle-xmark'}`}></i>
            {product.inStock ? 'In Stock - Ready to Ship' : 'Out of Stock'}
          </div>

          {/* Product Options */}
          <div className="product-options">
            {/* Color Selection */}
            <div className="option-group">
              <label className="option-label">
                Color: <span className="selected-value">{product.colors[selectedColor].name}</span>
              </label>
              <div className="color-options">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-btn ${selectedColor === index ? 'active' : ''}`}
                    style={{ backgroundColor: color.code }}
                    onClick={() => setSelectedColor(index)}
                    title={color.name}
                  ></button>
                ))}
              </div>
            </div>

            {/* Size/Storage Selection */}
            <div className="option-group">
              <label className="option-label">
                Storage: <span className="selected-value">{product.sizes[selectedSize]}</span>
              </label>
              <div className="size-options">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    className={`size-btn ${selectedSize === index ? 'active' : ''}`}
                    onClick={() => setSelectedSize(index)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="option-group">
              <label className="option-label">Quantity:</label>
              <div className="quantity-selector">
                <button 
                  className="qty-btn" 
                  onClick={() => handleQuantityChange('decrease')}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input type="number" value={quantity} className="qty-input" readOnly />
                <button className="qty-btn" onClick={() => handleQuantityChange('increase')}>
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Total Price Preview */}
          <div className="total-price-preview">
            <span className="total-label">Total:</span>
            <span className="total-amount">${(product.price * quantity).toFixed(2)}</span>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              className="btn-add-cart" 
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <i className="fa-solid fa-cart-shopping"></i>
              Add to Cart ({quantity})
            </button>
            <button 
              className="btn-buy-now"
              onClick={handleBuyNow}
              disabled={!product.inStock}
            >
              <i className="fa-solid fa-bolt"></i>
              Buy Now
            </button>
            <button className="btn-wishlist">
              <i className="fa-regular fa-heart"></i>
            </button>
          </div>

          {/* Additional Info */}
          <div className="additional-info">
            <div className="info-item">
              <i className="fa-solid fa-truck"></i>
              <span>Free Shipping on orders over $50</span>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-rotate-left"></i>
              <span>30 Days Return Policy</span>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-shield-halved"></i>
              <span>2 Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description Section - Below */}
      <div className="item-description">
        <div className="description-tabs">
          <button className="tab-btn active">Description</button>
        </div>

        <div className="description-content">
          <h2>Product Description</h2>
          <p>{product.description}</p>

          <h3>Key Features:</h3>
          <ul>
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <h3>What's in the Box:</h3>
          <ul>
            {product.boxContent.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};