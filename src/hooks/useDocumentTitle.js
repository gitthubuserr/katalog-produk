import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Katalog Produk` : 'Katalog Produk'
  }, [title])
}