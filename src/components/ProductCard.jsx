import { ShoppingCart } from 'lucide-react'
import './ProductCard.css'

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.isNew && <span className="badge new">Novo</span>}
        {product.discount && <span className="badge discount">-{product.discount}%</span>}
      </div>
      
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <div className="product-price">
            {product.originalPrice && (
              <span className="original-price">R$ {product.originalPrice.toFixed(2)}</span>
            )}
            <span className="price">R$ {product.price.toFixed(2)}</span>
          </div>
          
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={18} />
            Adicionar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
