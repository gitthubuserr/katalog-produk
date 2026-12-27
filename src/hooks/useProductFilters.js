import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

// URL state: kata kunci, filter, urutan, dan halaman disimpan di alamat web.
export function useProductFilters() {
  const [params, setParams] = useSearchParams()

  const filters = {
    q: params.get('q') ?? '',
    category: params.get('kategori') ?? '',
    status: params.get('status') ?? '',
    sort: params.get('urut') ?? 'name-asc',
    page: Math.max(1, Number.parseInt(params.get('hal'), 10) || 1),
  }

  const setFilter = useCallback(
    (name, value) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          if (value) next.set(name, value)
          else next.delete(name)
          if (name !== 'hal') next.delete('hal') // filter berubah, kembali ke halaman 1
          return next
        },
        { replace: name === 'q' },
      )
    },
    [setParams],
  )

  const reset = useCallback(() => setParams({}), [setParams])

  return { filters, setFilter, reset }
}