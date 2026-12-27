import { Link } from 'react-router'
import { useFetch } from '../hooks/useFetch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { getProducts } from '../services/productService.js'
import ProductGrid from '../components/ProductGrid.jsx'
import { EmptyState, ErrorMessage, Loading } from '../components/StateViews.jsx'

export default function HomePage() {
  useDocumentTitle('Beranda')
  const { data, error, isLoading, retry } = useFetch('products', getProducts)

  return (
    <>
      <section className="hero">
        <h1>Temukan produk yang tepat</h1>
        <p>Cari, saring, urutkan, dan simpan produk favorit Anda.</p>
        <Link className="btn primary" to="/produk">Jelajahi katalog</Link>
      </section>

      {isLoading && <Loading />}
      {error && <ErrorMessage message={error.message} onRetry={retry} />}
      {data?.length === 0 && <EmptyState title="Belum ada produk" />}
      {data?.length > 0 && (
        <>
          <dl className="stats">
            <div><dt>Total produk</dt><dd>{data.length}</dd></div>
            <div><dt>Kategori</dt><dd>{new Set(data.map((p) => p.category)).size}</dd></div>
          </dl>
          <h2>Rating tertinggi</h2>
          <ProductGrid products={[...data].sort((a, b) => b.rating - a.rating).slice(0, 4)} />
        </>
      )}
    </>
  )
}