import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import './Header.css'

function Header({ cartItemsCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src="/logo.png" alt="Beberibe 1285" className="logo-img" />
          <span className="logo-text">
            Beberibe <span className="logo-highlight">1285</span>
          </span>
        </Link>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Inicio</NavLink>
          <NavLink to="/episodios" onClick={() => setIsMenuOpen(false)}>Episodios</NavLink>
          <NavLink to="/loja" onClick={() => setIsMenuOpen(false)}>Loja</NavLink>
          <NavLink to="/sobre" onClick={() => setIsMenuOpen(false)}>Sobre</NavLink>
          <NavLink to="/parceiros" onClick={() => setIsMenuOpen(false)}>Parceiros</NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/carrinho" className="cart-btn" aria-label="Carrinho de compras">
            <ShoppingCart size={22} />
            {cartItemsCount > 0 && (
              <span className="cart-badge">{cartItemsCount}</span>
            )}
          </Link>

          <button
            className={`menu-btn ${isMenuOpen ? 'menu-open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            <span className="menu-line"></span>
            <span className="menu-line"></span>
            <span className="menu-line"></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
