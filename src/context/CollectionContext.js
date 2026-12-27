import { createContext, useContext } from 'react'

export const CollectionContext = createContext(null)

export function useCollection() {
  const context = useContext(CollectionContext)
  if (!context) throw new Error('useCollection harus dipakai di dalam CollectionProvider')
  return context
}