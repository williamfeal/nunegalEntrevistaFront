import Breadcrumbs from './Breadcrumbs.jsx'
import Link from '../router/Link.jsx'
import { useCart } from '../hooks/useCart.js'
import './Header.css'

export default function Header({ breadcrumbs }) {
  const { cartCount } = useCart()

  return (
    <header className="app-header">
      <div className="app-header__left">
        <Link to="/" className="app-header__brand">
          <span className="app-header__logo" aria-hidden="true">
            📱
          </span>
          <span className="app-header__title">SmartHub</span>
        </Link>
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <Link to="/cart" className="app-header__cart" aria-label="Ver carrito">
        <span className="app-header__cart-icon" aria-hidden="true">
          🛒
        </span>
        <span className="app-header__cart-label">Carrito</span>
        <span className="app-header__cart-count" aria-live="polite">
          {cartCount}
        </span>
      </Link>
    </header>
  )
}
