import { useCallback, useEffect, useState } from 'react'
import { getProductById } from '../api/client.js'

export function useProductDetail(productId) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadProduct = useCallback(async () => {
    if (!productId) return

    setLoading(true)
    setError(null)

    try {
      const data = await getProductById(productId)
      setProduct(data)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [productId])

  useEffect(() => {
    loadProduct()
  }, [loadProduct])

  return {
    product,
    loading,
    error,
    reload: loadProduct,
  }
}
