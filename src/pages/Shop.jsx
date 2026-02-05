import { useState } from 'react'
import { Filter, ShoppingBag } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import CoralDivider from '../components/CoralDivider'
import { products, categories } from '../data/products'
import './Shop.css'

function Shop({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory)

  return (
    <main className="shop-page">
      {/* Hero */}
      <section className="shop-hero">
        <div className="container">
          <ShoppingBag size={48} className="shop-hero__icon" />
          <h1>Nossa Loja</h1>
          <p>Produtos exclusivos do Beberibe 1285 para voce representar o Tricolor</p>
        </div>
      </section>

      <CoralDivider variant="simple" />

      {/* Content */}
      <section className="shop-content">
        <div className="container">
          <div className="shop-layout">
            {/* Filters Sidebar */}
            <aside className="shop-filters">
              <div className="filter-section">
                <h3>
                  <Filter size={18} />
                  Categorias
                </h3>
                <div className="filter-options">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products */}
            <div className="shop-products">
              <div className="products-info">
                <span>{filteredProducts.length} produtos encontrados</span>
              </div>

              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="no-products">
                  <ShoppingBag size={48} />
                  <p>Nenhum produto encontrado nesta categoria</p>
                  <button
                    className="reset-filter"
                    onClick={() => setSelectedCategory('Todos')}
                  >
                    Ver todos os produtos
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CoralDivider variant="gradient" className="coral-divider--margin-lg" />

      {/* CTA */}
      <section className="shop-cta">
        <div className="container">
          <div className="shop-cta__card">
            <h2>Nao encontrou o que procura?</h2>
            <p>
              Entre em contato conosco e sugira novos produtos! Estamos sempre buscando
              trazer o melhor para a torcida tricolor.
            </p>
            <a
              href="https://www.instagram.com/podcastbeberibe1285/"
              target="_blank"
              rel="noopener noreferrer"
              className="shop-cta__link"
            >
              Fale conosco no Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Shop
