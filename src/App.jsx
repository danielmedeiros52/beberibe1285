import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Episodes from './pages/Episodes'
import About from './pages/About'
import Partners from './pages/Partners'
import './App.css'

function App() {
  const [cartItems, setCartItems] = useState([])

  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevItems, { ...product, quantity: 1 }]
    })
  }

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <Router>
      <div className="app">
        <Header cartItemsCount={cartItemsCount} />
        <Routes>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
          <Route path="/loja" element={<Shop onAddToCart={handleAddToCart} />} />
          <Route path="/episodios" element={<Episodes />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/parceiros" element={<Partners />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
