import { useCallback, useEffect, useMemo, useState } from 'react'
import RouterContext from './RouterContext.js'

export default function RouterProvider({ children }) {
  const [path, setPath] = useState(() => {
    if (typeof window === 'undefined') return '/'
    return window.location.pathname || '/'
  })

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const handlePopState = () => {
      setPath(window.location.pathname || '/')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((nextPath) => {
    if (typeof window === 'undefined') return
    if (!nextPath || nextPath === window.location.pathname) return

    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }, [])

  const value = useMemo(() => ({ path, navigate }), [path, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}
