// Sidebar.jsx - FIXED with navigation
import React from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedCategory, setCategory } = useProducts();

  const categories = [
    { id: 'all', name: 'All Products', icon: 'fa-solid fa-border-all' },
    { id: 'laptop', name: 'Laptops', icon: 'fa-solid fa-laptop' },
    { id: 'mobile', name: 'Mobile', icon: 'fa-solid fa-mobile-screen-button' },
    { id: 'pc', name: 'Desktop PC', icon: 'fa-solid fa-desktop' },
    { id: 'audio', name: 'Headphones', icon: 'fa-solid fa-headphones' },
    { id: 'tv', name: 'Smart TV', icon: 'fa-solid fa-tv' }
  ];

  const handleCategoryClick = (categoryId) => {
    // Set the category
    setCategory(categoryId);
    
    // Navigate to home page if not already there
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <aside className="sidebar sides col-md-2">
      <div className="sidebar-header">
        <h3>Categories</h3>
      </div>

      <ul className="sidebar-nav">
        {categories.map((category) => (
          <li 
            key={category.id}
            className={`nav-item ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.id)}
          >
            <i className={category.icon}></i>
            <span>{category.name}</span>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <button className="logout-btn">Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;