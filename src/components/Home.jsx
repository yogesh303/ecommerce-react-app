// Home.jsx - Reset category when leaving home
import React, { useEffect } from 'react';
import Slider from './Slider';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';

const Home = () => {
  const { getFeaturedProducts, getAllProducts, selectedCategory, setCategory } = useProducts();
  
  const featuredProducts = getFeaturedProducts();
  const allProducts = getAllProducts();

  // Reset to 'all' when component unmounts (user navigates away)
  useEffect(() => {
    return () => {
      // This runs when component unmounts
      // Don't reset here, let user's selection persist
    };
  }, []);

  // Scroll to products when category changes
  useEffect(() => {
    if (selectedCategory !== 'all') {
      const productsSection = document.querySelector('.all-products-section');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [selectedCategory]);

  return (
    <div className="col-md-10">
      {/* Slider Section */}
      {/* <Slider /> */}

      {/* Featured Products Section */}
      {selectedCategory === 'all' && (
        <section className="featured-section">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Handpicked items just for you</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* All Products Section */}
      <section className="all-products-section">
        <div className="section-header">
          <h2 className="section-title">
            {selectedCategory === 'all' 
              ? 'All Products' 
              : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`
            }
          </h2>
          <p className="section-subtitle">
            {allProducts.length} {allProducts.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        {allProducts.length > 0 ? (
          <div className="products-grid">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <i className="fa-solid fa-box-open"></i>
            <h3>No products found</h3>
            <p>Try selecting a different category</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;