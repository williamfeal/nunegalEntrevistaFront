import Link from '../router/Link.jsx'
import './Breadcrumbs.css'

export default function Breadcrumbs({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null
  }

  return (
    <nav className="breadcrumbs" aria-label="Ruta de navegación">
      <ol className="breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li className="breadcrumbs__item" key={item.label}>
              {isLast || !item.to ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
