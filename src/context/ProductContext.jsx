// ProductContext.jsx
import React, { createContext, useContext, useState } from 'react';

// MacBook images
import macMain from "../images/products/mactop.jpeg";
import macSide from "../images/products/macmain.jpg";
import macBack from "../images/products/macopen.webp";
import macOpen from "../images/products/maclook.jpg";

// iPhone images
import iphoneMain from "../images/products/iphonemain.png";
import iphoneSide from "../images/products/iphonelook.jpg";
import iphoneBack from "../images/products/iphoneside.jpg";
import iphoneCamera from "../images/products/iphonecamera.jpg";

// Dell images
import dellMain from "../images/products/dellleft.png";
import dellKeyboard from "../images/products/dellook.jpg";
import dellSide from "../images/products/dellright.jpg";
import dellPorts from "../images/products/delltop.jpg";

// Sony images
import sonyMain from "../images/products/sonywhite.jpg";
import sonySide from "../images/products/sonyspeed.png";
import sonyFolded from "../images/products/sonyside.jpg";
import sonyCase from "../images/products/sonylook.png";


// Create Context
const ProductContext = createContext();

// Sample hardcoded products data
const productsData = [
  {
    id: 1,
    name: "MacBook Pro 16\" M3 Max - Space Black",
    category: "Electronics / Laptops",
    price: 2499,
    originalPrice: 2799,
    discount: 11,
    rating: 4.8,
    reviews: 256,
    inStock: true,
    images: [
      macMain,
      macSide,
      macBack,
      macOpen
    ],
    colors: [
      { name: 'Space Black', code: '#2c2c2c' },
      { name: 'Silver', code: '#c0c0c0' },
      { name: 'White', code: '#e8e8e8' }
    ],
    sizes: ['512GB', '1TB', '2TB'],
    description: "The MacBook Pro 16\" with M3 Max chip delivers unprecedented performance for professionals. With its stunning Liquid Retina XDR display and up to 22 hours of battery life, it's the ultimate pro notebook.",
    features: [
      "Apple M3 Max chip with 16-core CPU and 40-core GPU",
      "16.2-inch Liquid Retina XDR display",
      "Up to 128GB unified memory",
      "Up to 8TB SSD storage",
      "1080p FaceTime HD camera",
      "Six-speaker sound system with force-cancelling woofers",
      "Studio-quality three-mic array"
    ],
    boxContent: [
      "16-inch MacBook Pro",
      "140W USB-C Power Adapter",
      "USB-C to MagSafe 3 Cable (2m)",
      "Documentation"
    ]
  },
  {
    id: 2,
    name: "iPhone 15 Pro Max",
    category: "Electronics / Mobile",
    price: 1199,
    originalPrice: 1299,
    discount: 8,
    rating: 4.7,
    reviews: 489,
    inStock: true,
    images: [
      iphoneMain,
      iphoneSide,
      iphoneBack,
      iphoneCamera
    ],
    colors: [
      { name: 'Titanium Black', code: '#1a1a1a' },
      { name: 'Titanium Blue', code: '#4a5f7f' },
      { name: 'Natural Titanium', code: '#d4d4d4' }
    ],
    sizes: ['128GB', '256GB', '512GB', '1TB'],
    description: "iPhone 15 Pro Max. Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.",
    features: [
      dellMain,
      dellKeyboard,
      dellSide,
      dellPorts
    ],
    boxContent: [
      "iPhone 15 Pro Max",
      "USB-C to USB-C Cable",
      "Documentation"
    ]
  },
  {
    id: 3,
    name: "Dell XPS 15 9530",
    category: "Electronics / Laptops",
    price: 1799,
    originalPrice: 1999,
    discount: 10,
    rating: 4.6,
    reviews: 178,
    inStock: true,
    images: [
      dellMain,
      dellKeyboard,
      dellSide,
      dellPorts
      
    ],
    colors: [
      { name: 'Platinum Silver', code: '#c0c0c0' },
      { name: 'Graphite', code: '#3c3c3c' }
    ],
    sizes: ['512GB', '1TB'],
    description: "The XPS 15 features a stunning InfinityEdge display and powerful performance in a premium design. Perfect for creators and professionals.",
    features: [
      "13th Gen Intel Core i7 processor",
      "15.6-inch FHD+ InfinityEdge display",
      "NVIDIA GeForce RTX 4050 Graphics",
      "16GB DDR5 RAM",
      "Killer Wi-Fi 6E",
      "Backlit keyboard"
    ],
    boxContent: [
      "Dell XPS 15 Laptop",
      "130W Power Adapter",
      "Quick Start Guide"
    ]
  },
  {
    id: 4,
    name: "Sony WH-1000XM5 Headphones",
    category: "Electronics / Audio",
    price: 399,
    originalPrice: 449,
    discount: 11,
    rating: 4.9,
    reviews: 892,
    inStock: true,
    images: [
      sonyMain,
      sonySide,
      sonyFolded,
      sonyCase
    ],
    colors: [
      { name: 'Black', code: '#000000' },
      { name: 'Silver', code: '#c0c0c0' }
    ],
    sizes: ['Standard'],
    description: "Industry-leading noise cancellation with exceptional sound quality. The WH-1000XM5 offers premium comfort and superior call quality.",
    features: [
      "Industry-leading noise cancellation",
      "Up to 30-hour battery life",
      "Multipoint connection",
      "Speak-to-Chat technology",
      "Premium sound quality with LDAC",
      "Comfortable lightweight design"
    ],
    boxContent: [
      "WH-1000XM5 Headphones",
      "Carrying Case",
      "USB-C Cable",
      "Audio Cable",
      "Documentation"
    ]
  }
];

// Provider Component
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(productsData);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all'); // ADD THIS

  // Get all products
  const getAllProducts = () => {
    if (selectedCategory === 'all') {
      return products;
    }
    return products.filter(p => 
      p.category.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  };

  // Get product by ID
  const getProductById = (id) => {
    const product = products.find(p => p.id === parseInt(id));
    setSelectedProduct(product);
    return product;
  };

  // Get products by category
  const getProductsByCategory = (category) => {
    if (category === 'all') {
      return products;
    }
    return products.filter(p => 
      p.category.toLowerCase().includes(category.toLowerCase())
    );
  };

  // Set selected category - ADD THIS
  const setCategory = (category) => {
    setSelectedCategory(category);
  };

  // Search products
  const searchProducts = (query) => {
    return products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  // Filter products by price range
  const filterByPrice = (min, max) => {
    return products.filter(p => p.price >= min && p.price <= max);
  };

  // Get featured products (first 4 products)
  const getFeaturedProducts = () => {
    return products.slice(0, 4);
  };

  const value = {
    products,
    selectedProduct,
    selectedCategory, // ADD THIS
    getAllProducts,
    getProductById,
    getProductsByCategory,
    setCategory, // ADD THIS
    searchProducts,
    filterByPrice,
    getFeaturedProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export default ProductContext;