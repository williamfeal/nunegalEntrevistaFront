import { useEffect, useMemo, useState } from 'react'
import { addProductToCart } from '../api/client.js'
import { useProductDetail } from '../hooks/useProductDetail.js'
import Link from '../router/Link.jsx'
import { useCart } from '../hooks/useCart.js'
import { formatDetailValue, formatPrice } from '../utils/format.js'
import './ProductDetailPage.css'

function SpecRow({ label, value }) {
  return (
    <div className="product-specs__row">
      <span className="product-specs__label">{label}</span>
      <span className="product-specs__value">{formatDetailValue(value)}</span>
    </div>
  )
}

export default function ProductDetailPage({ productId }) {
  const { product, loading, error } = useProductDetail(productId)
  const { registerCartAddition } = useCart()

  const [selectedColor, setSelectedColor] = useState('')
  const [selectedStorage, setSelectedStorage] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const options = product?.options ?? {}
  const availableColors = options.colors ?? []
  const availableStorages = options.storages ?? []

  useEffect(() => {
    if (!product) return

    const defaultColor = product.options?.colors?.[0]?.code ?? ''
    const defaultStorage = product.options?.storages?.[0]?.code ?? ''

    setSelectedColor(defaultColor)
    setSelectedStorage(defaultStorage)
    setFeedback(null)
  }, [product])

  const canAddToCart = useMemo(() => {
    return Boolean(product && selectedColor && selectedStorage)
  }, [product, selectedColor, selectedStorage])

  const handleAddToCart = async () => {
    if (!product || !canAddToCart) return

    setIsAdding(true)
    setFeedback(null)

    try {
      const response = await addProductToCart({
        id: product.id,
        colorCode: selectedColor,
        storageCode: selectedStorage,
      })

      const count = response?.count ?? response?.items ?? response?.cartCount

      const selectedColorOption = availableColors.find((color) => color.code === selectedColor)
      const selectedStorageOption = availableStorages.find(
        (storage) => storage.code === selectedStorage,
      )

      registerCartAddition({
        product,
        colorCode: selectedColor,
        colorName: selectedColorOption?.name,
        storageCode: selectedStorage,
        storageName: selectedStorageOption?.name,
        countFromApi: count,
      })

      setFeedback({ type: 'success', message: 'Producto añadido al carrito.' })
    } catch {
      setFeedback({
        type: 'error',
        message: 'No hemos podido añadir el producto. Inténtalo de nuevo.',
      })
    } finally {
      setIsAdding(false)
    }
  }

  if (loading) {
    return <p className="page__status">Cargando detalle del producto...</p>
  }

  if (error) {
    return (
      <p className="page__status page__status--error">
        Ha ocurrido un error al cargar el detalle. Inténtalo más tarde.
      </p>
    )
  }

  if (!product) {
    return (
      <p className="page__status page__status--error">
        No hemos encontrado el producto solicitado.
      </p>
    )
  }

  const dimensions = product.dimentions ?? product.dimensions
  const secondaryCamera = product.secondaryCmera ?? product.secondaryCamera
  const cameras = [product.primaryCamera, secondaryCamera].filter(Boolean)

  return (
    <section className="page page--detail">
      <Link to="/" className="page__back-link">
        ← Volver al listado
      </Link>

      <div className="product-detail">
        <div className="product-detail__image">
          <img src={product.imgUrl} alt={`${product.brand} ${product.model}`} />
        </div>
        <div className="product-detail__content">
          <header className="product-detail__header">
            <h1>{product.brand}</h1>
            <h2>{product.model}</h2>
            <p className="product-detail__price">{formatPrice(product.price)}</p>
          </header>

          <div className="product-specs">
            <SpecRow label="Marca" value={product.brand} />
            <SpecRow label="Modelo" value={product.model} />
            <SpecRow label="Precio" value={formatPrice(product.price)} />
            <SpecRow label="CPU" value={product.cpu} />
            <SpecRow label="RAM" value={product.ram} />
            <SpecRow label="Sistema operativo" value={product.os} />
            <SpecRow
              label="Resolución de pantalla"
              value={product.displayResolution}
            />
            <SpecRow label="Batería" value={product.battery} />
            <SpecRow label="Cámaras" value={cameras} />
            <SpecRow label="Dimensiones" value={dimensions} />
            <SpecRow label="Peso" value={product.weight} />
          </div>

          <div className="product-actions">
            <div className="product-actions__controls">
              <label className="product-actions__field">
                <span>Almacenamiento</span>
                <select
                  value={selectedStorage}
                  onChange={(event) => setSelectedStorage(event.target.value)}
                >
                  {availableStorages.map((storage) => (
                    <option key={storage.code} value={storage.code}>
                      {storage.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="product-actions__field">
                <span>Color</span>
                <select
                  value={selectedColor}
                  onChange={(event) => setSelectedColor(event.target.value)}
                >
                  {availableColors.map((color) => (
                    <option key={color.code} value={color.code}>
                      {color.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="button"
              className="product-actions__button"
              onClick={handleAddToCart}
              disabled={!canAddToCart || isAdding}
            >
              {isAdding ? 'Añadiendo...' : 'Añadir'}
            </button>

            {feedback && (
              <p
                className={`product-actions__feedback product-actions__feedback--${feedback.type}`}
              >
                {feedback.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
