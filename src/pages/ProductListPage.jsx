import { useMemo, useState } from 'react'
import { useProductList } from '../hooks/useProductList.js'
import { useRouter } from '../router/useRouter.js'
import ProductGrid from '../components/ProductGrid.jsx'
import SearchBar from '../components/SearchBar.jsx'
import './ProductListPage.css'

function filterProducts(products, term) {
  const normalized = term.trim().toLowerCase()
  if (!normalized) return products

  return products.filter((product) => {
    const brand = product.brand?.toLowerCase() ?? ''
    const model = product.model?.toLowerCase() ?? ''
    return brand.includes(normalized) || model.includes(normalized)
  })
}

export default function ProductListPage() {
  const { products, loading, error } = useProductList()
  const { navigate } = useRouter()
  const [search, setSearch] = useState('')

  const filteredProducts = useMemo(
    () => filterProducts(products, search),
    [products, search],
  )

  const handleSelect = (product) => {
    navigate(`/product/${product.id}`)
  }

  return (
    <section className="page page--list">
      <SearchBar value={search} onChange={setSearch} />

      {loading && <p className="page__status">Cargando productos...</p>}
      {error && (
        <p className="page__status page__status--error">
          No hemos podido cargar los productos. Inténtalo de nuevo más tarde.
        </p>
      )}

      {!loading && !error && <ProductGrid products={filteredProducts} onSelect={handleSelect} />}
    </section>
  )
}
