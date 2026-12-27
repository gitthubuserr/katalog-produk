import { Link } from 'react-router'
import { useFetch } from '../hooks/useFetch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useCollection } from '../context/CollectionContext.js'
import { getProducts } from '../services/productService.js'
import ProductGrid from '../components/ProductGrid.jsx'
import { EmptyState, ErrorMessage, Loading } from '../components/StateViews.jsx'

export default function FavoritesPage() {
  useDocumentTitle('Favorit')
  const { favorites } = useCollection()
  const { data, error, isLoading, retry } = useFetch('products', getProducts)
  const saved = (data ?? []).filter((p) => favorites.includes(p.id))

  return (
    <>
      <h1>Favorit saya</h1>
      {isLoading && <Loading />}
      {error && <ErrorMessage message={error.message} onRetry={retry} />}
      {data && saved.length === 0 && (
        <EmptyState title="Belum ada favorit">
          <p>Tekan tombol Favorit pada produk untuk menyimpannya.</p>
          <Link className="btn primary" to="/produk">Lihat katalog</Link>
        </EmptyState>
      )}
      {saved.length > 0 && <ProductGrid products={saved} />}
    </>
  )
}