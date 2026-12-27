import { useCallback, useMemo } from 'react'
import { useFetch } from '../hooks/useFetch.js'
import { useProductFilters } from '../hooks/useProductFilters.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { getProducts } from '../services/productService.js'
import { filterProducts, formatCategory, paginate } from '../utils/products.js'
import { PAGE_SIZE } from '../config.js'
import SearchBar from '../components/SearchBar.jsx'
import SelectField from '../components/SelectField.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import Pagination from '../components/Pagination.jsx'
import { EmptyState, ErrorMessage, Loading } from '../components/StateViews.jsx'

const STATUS_OPTIONS = [['', 'Semua stok'], ['tersedia', 'Tersedia'], ['menipis', 'Stok menipis']]
const SORT_OPTIONS = [
  ['name-asc', 'Nama A-Z'],
  ['name-desc', 'Nama Z-A'],
  ['price-asc', 'Harga termurah'],
  ['price-desc', 'Harga termahal'],
  ['rating-desc', 'Rating tertinggi'],
]

export default function ProductsPage() {
  useDocumentTitle('Produk')
  const { data, error, isLoading, retry } = useFetch('products', getProducts)
  const { filters, setFilter, reset } = useProductFilters()
  const search = useCallback((value) => setFilter('q', value), [setFilter])

  const categories = useMemo(
    () => [...new Set((data ?? []).map((p) => p.category))].sort(),
    [data],
  )
  const results = filterProducts(data ?? [], filters)
  const { items, current, totalPages } = paginate(results, filters.page, PAGE_SIZE)

  return (
    <>
      <h1>Katalog produk</h1>
      <div className="toolbar">
        <SearchBar value={filters.q} onSearch={search} />
        <SelectField
          label="Kategori"
          value={filters.category}
          onChange={(v) => setFilter('kategori', v)}
          options={[['', 'Semua kategori'], ...categories.map((c) => [c, formatCategory(c)])]}
        />
        <SelectField label="Status" value={filters.status} onChange={(v) => setFilter('status', v)} options={STATUS_OPTIONS} />
        <SelectField label="Urutkan" value={filters.sort} onChange={(v) => setFilter('urut', v)} options={SORT_OPTIONS} />
        <button className="btn" onClick={reset}>Reset</button>
      </div>

      {isLoading && <Loading />}
      {error && <ErrorMessage message={error.message} onRetry={retry} />}
      {data?.length === 0 && <EmptyState title="Belum ada produk" />}
      {data?.length > 0 && results.length === 0 && (
        <EmptyState title="Produk tidak ditemukan">
          <p>Ubah kata kunci atau filter Anda.</p>
          <button className="btn primary" onClick={reset}>Hapus semua filter</button>
        </EmptyState>
      )}
      {results.length > 0 && (
        <>
          <p className="muted" role="status">{results.length} produk ditemukan</p>
          <ProductGrid products={items} />
          <Pagination current={current} totalPages={totalPages} onChange={(p) => setFilter('hal', String(p))} />
        </>
      )}
    </>
  )
}