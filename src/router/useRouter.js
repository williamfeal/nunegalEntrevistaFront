import { useContext } from 'react'
import RouterContext from './RouterContext.js'

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) {
    throw new Error('useRouter debe utilizarse dentro de RouterProvider')
  }

  return context
}
