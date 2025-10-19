import Header from './components/Header.jsx'
import CartProvider from './context/CartProvider.jsx'
import './App.css'
import CartPage from './pages/CartPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import ProductListPage from './pages/ProductListPage.jsx'
import Link from './router/Link.jsx'
import RouterProvider from './router/RouterProvider.jsx'
import { useRouter } from './router/useRouter.js'

function matchRoute(path) {
  if (path === '/') {
    return { name: 'product-list', params: {} }
  }

  if (path === '/cart') {
    return { name: 'cart', params: {} }
  }

  const detailMatch = path.match(/^\/product\/([^/]+)$/)
  if (detailMatch) {
    return {
      name: 'product-detail',
      params: { id: decodeURIComponent(detailMatch[1]) },
    }
  }

  return { name: 'not-found', params: {} }
}

function buildBreadcrumbs(route) {
  switch (route.name) {
    case 'product-list':
      return [{ label: 'Listado de productos' }]
    case 'product-detail':
      return [
        { label: 'Listado de productos', to: '/' },
        { label: 'Detalle del producto' },
      ]
    case 'cart':
      return [
        { label: 'Listado de productos', to: '/' },
        { label: 'Carrito' },
      ]
    default:
      return [{ label: 'Página no encontrada' }]
  }
}

function RouterOutlet() {
  const { path } = useRouter()
  const route = matchRoute(path)
  const breadcrumbs = buildBreadcrumbs(route)

  let content
  switch (route.name) {
    case 'product-list':
      content = <ProductListPage />
      break
    case 'product-detail':
      content = <ProductDetailPage productId={route.params.id} />
      break
    case 'cart':
      content = <CartPage />
      break
    default:
      content = (
        <div className="page">
          <p className="page__status page__status--error">
            Ups, la página que buscas no existe.
          </p>
          <Link to="/" className="page__back-link">
            Volver al inicio
          </Link>
        </div>
      )
  }

  return (
    <div className="app-shell">
      <Header breadcrumbs={breadcrumbs} />
      <main className="app-main">{content}</main>
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <RouterProvider>
        <RouterOutlet />
      </RouterProvider>
    </CartProvider>
  )
}
