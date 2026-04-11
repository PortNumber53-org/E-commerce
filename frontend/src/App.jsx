import { useState, useMemo } from 'react'
import ProductCard from './components/ProductCard'
import './App.css'

const sampleProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life',
    price: 149.99,
    image: 'https://via.placeholder.com/200x200/3b82f6/ffffff?text=Headphones',
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'Track your fitness goals with built-in GPS and heart rate monitor',
    price: 299.99,
    image: 'https://via.placeholder.com/200x200/10b981/ffffff?text=Smart+Watch',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    description: 'Water-resistant laptop backpack with USB charging port',
    price: 49.99,
    image: 'https://via.placeholder.com/200x200/8b5cf6/ffffff?text=Backpack'
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    description: 'Portable wireless speaker with 360-degree sound',
    price: 79.99,
    image: 'https://via.placeholder.com/200x200/f59e0b/ffffff?text=Speaker',
    badge: 'Sale'
  },
  {
    id: 5,
    name: 'Phone Stand',
    description: 'Adjustable phone stand for desk with cable management',
    price: 24.99,
    image: 'https://via.placeholder.com/200x200/6b7280/ffffff?text=Phone+Stand'
  },
  {
    id: 6,
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI and SD card reader',
    price: 69.99,
    image: 'https://via.placeholder.com/200x200/ec4899/ffffff?text=USB+Hub'
  }
]

function App() {
  const [cart, setCart] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = sampleProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      <header className="header">
        <div className="container header-content">
          <h1 className="logo">🛍️ E-Shop</h1>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="cart">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cart}</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <section className="hero">
            <h2>Welcome to E-Shop</h2>
            <p>Discover amazing products at great prices</p>
          </section>

          <section className="products">
            <h3 className="section-title">Featured Products</h3>
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={() => setCart(prev => prev + 1)} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 E-Shop. Built with React + Vite + Cloudflare</p>
        </div>
      </footer>
    </div>
  )
}

export default App
