import { useCallback, useMemo, useState } from 'react'
import CartContext from './CartContext.js'

const LEGACY_KEY = 'itx-cart-count'
const STORAGE_KEY = 'itx-cart-state'

const createDefaultState = () => ({ count: 0, items: [] })

function normalizeState(maybeState) {
  if (!maybeState || typeof maybeState !== 'object') {
    return createDefaultState()
  }

  const count = Number.isFinite(maybeState.count) && maybeState.count >= 0 ? maybeState.count : 0
  const items = Array.isArray(maybeState.items) ? maybeState.items : []

  return {
    count,
    items: items
      .filter(Boolean)
      .map((item) => {
        const timestamp = item.addedAt ?? Date.now()
        const entryId = item.entryId ?? `${item.id ?? 'item'}-${timestamp}`

        return {
          entryId,
          id: item.id,
          brand: item.brand,
          model: item.model,
          price: item.price,
          imgUrl: item.imgUrl,
          colorCode: item.colorCode,
          colorName: item.colorName,
          storageCode: item.storageCode,
          storageName: item.storageName,
          addedAt: timestamp,
        }
      }),
  }
}

function readInitialState() {
  if (typeof window === 'undefined') return createDefaultState()

  try {
    const storage = window.localStorage
    if (!storage) return createDefaultState()

    const raw = storage.getItem(STORAGE_KEY)
    if (raw) {
      return normalizeState(JSON.parse(raw))
    }

    // Legacy migration: only count stored
    const legacyRaw = storage.getItem(LEGACY_KEY)
    if (legacyRaw) {
      const count = Number.parseInt(legacyRaw, 10)
      const initialState = normalizeState({ count })
      storage.removeItem(LEGACY_KEY)
      storage.setItem(STORAGE_KEY, JSON.stringify(initialState))
      return initialState
    }
  } catch {
    // ignore parsing/storage errors and fall back to default
  }

  return createDefaultState()
}

function persistState(state) {
  if (typeof window === 'undefined') return

  try {
    const storage = window.localStorage
    storage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota/security errors
  }
}

export default function CartProvider({ children }) {
  const [cartState, setCartState] = useState(() => readInitialState())

  const registerCartAddition = useCallback((item) => {
    setCartState((prev) => {
      const {
        product,
        colorCode,
        colorName,
        storageCode,
        storageName,
        countFromApi,
      } = item

      const timestamp = Date.now()
      const newEntry = {
        entryId: `${product.id}-${timestamp}`,
        id: product.id,
        brand: product.brand,
        model: product.model,
        price: product.price,
        imgUrl: product.imgUrl,
        colorCode,
        colorName,
        storageCode,
        storageName,
        addedAt: timestamp,
      }

      const nextItems = [...prev.items, newEntry]
      const hasValidApiCount = Number.isFinite(countFromApi) && countFromApi >= 0
      const inferredCount = hasValidApiCount ? countFromApi : prev.count + 1
      const nextCount = Math.max(inferredCount, nextItems.length)

      const nextState = {
        count: nextCount,
        items: nextItems,
      }

      persistState(nextState)
      return nextState
    })
  }, [])

  const removeCartItem = useCallback((entryId) => {
    setCartState((prev) => {
      const nextItems = prev.items.filter((item) => item.entryId !== entryId)
      if (nextItems.length === prev.items.length) {
        return prev
      }

      const nextCount = Math.max(nextItems.length, prev.count - 1, 0)
      const nextState = {
        count: nextCount,
        items: nextItems,
      }

      persistState(nextState)
      return nextState
    })
  }, [])

  const value = useMemo(
    () => ({
      cartCount: cartState.count,
      cartItems: cartState.items,
      registerCartAddition,
      removeCartItem,
    }),
    [cartState, registerCartAddition, removeCartItem],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
