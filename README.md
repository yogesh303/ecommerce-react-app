# E-Commerce React Application

A modern, full-featured e-commerce web application built with React, featuring product browsing, cart management, and a beautiful responsive UI.

![E-Commerce App](https://img.shields.io/badge/React-18.x-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🚀 Features

### Core Functionality
- ✅ **Product Catalog** - Browse all products with beautiful card layouts
- ✅ **Category Filtering** - Filter products by categories (Laptops, Mobile, PC, etc.)
- ✅ **Product Details** - Detailed product view with image gallery
- ✅ **Shopping Cart** - Add/remove items with quantity management
- ✅ **Cart Badge** - Real-time cart count in header
- ✅ **Persistent Cart** - Cart data saved in localStorage
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile

| Home | Product | Cart |
|------|--------|------|
| ![](screenshots/image1.png) | ![](screenshots/image2.png) | ![](screenshots/image3.png) |

### Product Features
- Product image gallery with thumbnails
- Color and size/storage selection
- Quantity selector
- Stock status indicators
- Discount badges
- Star ratings and reviews
- Add to cart with custom quantity
- Buy now (direct checkout)
- Wishlist button

### UI/UX Features
- Smooth animations and transitions
- Gradient buttons and backgrounds
- Card hover effects with shadows
- Category active states
- Empty state handling
- Loading states
- Toast notifications

## 🛠️ Technologies Used

- **React** (18.x) - Frontend framework
- **React Router DOM** - Navigation and routing
- **Context API** - State management
- **CSS3** - Styling with gradients and animations
- **Bootstrap 5** - Grid system
- **Font Awesome** - Icons
- **localStorage** - Cart persistence

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ecommerce-react-app.git
cd ecommerce-react-app
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
```
http://localhost:5173
```

## 📦 Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.x.x",
    "bootstrap": "^5.3.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.4.0"
  }
}
```

## 🎯 Usage

### Browse Products
- View all products on the home page
- Click category in sidebar to filter products
- Scroll through featured products section

### Add to Cart
1. Click on a product card to view details
2. Select color and storage options
3. Choose quantity
4. Click "Add to Cart" or "Buy Now"

### Manage Cart
- Click cart icon in header to view cart
- Update quantities with +/- buttons
- Remove items with X button
- View total price with tax calculation
- Click "Buy Now" to checkout

### Category Navigation
- Click any category in sidebar
- Products filter automatically
- Returns to home page if on different route

## 🎨 Key Components

### ProductContext
Manages product data and category filtering
```javascript
- getAllProducts()
- getProductById(id)
- getProductsByCategory(category)
- setCategory(category)
- getFeaturedProducts()
```

### CartContext
Handles cart operations and persistence
```javascript
- addToCart(product, color, size, quantity)
- removeFromCart(id, color, size)
- updateQuantity(id, color, size, quantity)
- getCartTotal()
- getCartCount()
- clearCart()
```

## 🎨 Customization

### Colors
Primary gradient colors defined in CSS:
```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--primary-color: #667eea;
--secondary-color: #764ba2;
```

### Products
Edit `src/context/ProductContext.jsx` to add/modify products:
```javascript
const productsData = [
  {
    id: 1,
    name: "Product Name",
    category: "Electronics / Laptops",
    price: 999,
    // ... more fields
  }
];
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🚀 Build for Production
```bash
npm run build
# or
yarn build
```

The production-ready files will be in the `dist/` folder.

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Payment gateway integration
- [ ] Order history
- [ ] Product reviews system
- [ ] Search functionality
- [ ] Wishlist page
- [ ] Product comparison
- [ ] Admin dashboard
- [ ] Backend API integration
- [ ] Email notifications
- [ ] Multiple languages

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Font Awesome for icons
- Bootstrap for grid system
- React community for amazing tools
- Inspiration from modern e-commerce platforms

## 📞 Support

For support, email your-email@example.com or create an issue in this repository.

---

Made with ❤️ using React