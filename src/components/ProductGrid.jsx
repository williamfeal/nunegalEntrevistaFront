import ProductCard from './ProductCard.jsx'
import './ProductGrid.css'

export default function ProductGrid({ products, onSelect }) {
  if (!products.length) {
    return <p className="product-grid__empty">No hay productos que cumplan tu búsqueda.</p>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onSelect={onSelect} />
      ))}
    </div>
  )
}
