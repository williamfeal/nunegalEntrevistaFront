import { formatPrice } from '../utils/format.js'
import './ProductCard.css'

export default function ProductCard({ product, onSelect }) {
  const { brand, model, price, imgUrl } = product
  const displayPrice = formatPrice(price)

  return (
    <button type="button" className="product-card" onClick={() => onSelect(product)}>
      <div className="product-card__image">
        <img src={imgUrl} alt={`${brand} ${model}`} loading="lazy" />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{brand}</h3>
        <p className="product-card__subtitle">{model}</p>
        <p className="product-card__price">{displayPrice}</p>
      </div>
    </button>
  )
}
