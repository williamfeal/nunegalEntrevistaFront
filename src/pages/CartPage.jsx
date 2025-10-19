import Link from '../router/Link.jsx'
import { useCart } from '../hooks/useCart.js'
import { formatPrice } from '../utils/format.js'
import './CartPage.css'

export default function CartPage() {
  const { cartCount, cartItems, removeCartItem } = useCart()
  const totalItems = Math.max(cartCount, cartItems.length)
  const hasItems = totalItems > 0

  const handleRemove = (entryId) => {
    removeCartItem(entryId)
  }

  return (
    <section className="page page--cart">
      <header className="cart-header">
        <h1>Tu carrito</h1>
        <p className="cart-header__subtitle">
          Gestiona los dispositivos añadidos antes de completar tu compra.
        </p>
      </header>

      <div className="cart-summary" aria-live="polite">
        <span className="cart-summary__badge">{totalItems}</span>
        <div className="cart-summary__content">
          <h2>{hasItems ? 'Productos listos' : 'Tu carrito está vacío'}</h2>
          <p>
            {hasItems
              ? 'Puedes revisar el listado completo antes de proceder con el pedido.'
              : 'Vuelve al catálogo y elige un dispositivo para añadirlo.'}
          </p>
        </div>
      </div>

      {hasItems ? (
        <ul className="cart-items">
          {cartItems.map((item) => (
            <li className="cart-item" key={item.entryId}>
              <div className="cart-item__media">
                {item.imgUrl ? (
                  <img src={item.imgUrl} alt={`${item.brand} ${item.model}`} loading="lazy" />
                ) : (
                  <span className="cart-item__placeholder" aria-hidden="true">
                    📱
                  </span>
                )}
              </div>
              <div className="cart-item__body">
                <h3>{item.brand}</h3>
                <p className="cart-item__model">{item.model}</p>
                <dl className="cart-item__options">
                  <div>
                    <dt>Color</dt>
                    <dd>{item.colorName ?? item.colorCode}</dd>
                  </div>
                  <div>
                    <dt>Almacenamiento</dt>
                    <dd>{item.storageName ?? item.storageCode}</dd>
                  </div>
                </dl>
              </div>
              <div className="cart-item__meta">
                <span className="cart-item__price">{formatPrice(item.price)}</span>
                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={() => handleRemove(item.entryId)}
                >
                  Quitar
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="cart-items__empty">
          No hay productos en la cesta todavía. Añade un dispositivo desde el listado para verlo aquí.
        </p>
      )}

      <div className="cart-actions">
        <Link to="/" className="cart-actions__primary">
          ← Seguir explorando productos
        </Link>
        {hasItems && (
          <button type="button" className="cart-actions__secondary" disabled>
            Finalizar compra (prototipo)
          </button>
        )}
      </div>
    </section>
  )
}
