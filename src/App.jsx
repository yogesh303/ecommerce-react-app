// App.jsx
import './App.css';
import { Header } from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Item } from './components/Item';
import Cart from './components/Cart';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <Router>
          <div className="main">
            <Header />
            <div className="container-fluid">
              <div className="row">
                <Sidebar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/item/:id" element={<Item />} />
                  <Route path="/cart" element={<Cart />} />
                </Routes>
              </div>
            </div>
          </div>
        </Router>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;