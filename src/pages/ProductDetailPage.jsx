import { Link, useLocation, useParams } from 'react-router'
import { useFetch } from '../hooks/useFetch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useCollection } from '../context/CollectionContext.js'
import { getProductById } from '../services/productService.js'
import { formatCategory, formatPrice } from '../utils/products.js'
import FavoriteButton from '../components/FavoriteButton.jsx'
import NoteForm from '../components/NoteForm.jsx'
import { ErrorMessage, Loading } from '../components/StateViews.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const location = useLocation()
  const { notes, addNote, removeNote } = useCollection()
  const { data: product, error, isLoading, retry } = useFetch(`product:${id}`, (options) =>
    getProductById(id, options),
  )
  useDocumentTitle(product?.title)

  const backTo = location.state?.from ?? '/produk'
  if (isLoading) return <Loading />
  if (error)
    return (
      <>
        <ErrorMessage message={error.message} onRetry={retry} />
        <p><Link to={backTo}>Kembali ke katalog</Link></p>
      </>
    )

  const productNotes = notes[product.id] ?? []

  return (
    <>
      <p><Link to={backTo}>← Kembali</Link></p>
      <article className="detail">
        <img src={product.images?.[0] ?? product.thumbnail} alt={product.title} width="500" height="500" />
        <div>
          <p className="muted">{formatCategory(product.category)}</p>
          <h1>{product.title}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <dl className="specs">
            <dt>Merek</dt><dd>{product.brand ?? '-'}</dd>
            <dt>Rating</dt><dd>{product.rating} / 5</dd>
            <dt>Stok</dt><dd>{product.stock}</dd>
            <dt>Garansi</dt><dd>{product.warrantyInformation ?? '-'}</dd>
            <dt>Pengiriman</dt><dd>{product.shippingInformation ?? '-'}</dd>
          </dl>
          <FavoriteButton id={product.id} title={product.title} />
        </div>
      </article>

      <section>
        <h2>Catatan saya</h2>
        {/* key: form dikosongkan saat pindah produk */}
        <NoteForm key={product.id} onSubmit={(note) => addNote(product.id, note)} />
        {productNotes.length === 0 ? (
          <p className="muted">Belum ada catatan untuk produk ini.</p>
        ) : (
          <ul className="notes">
            {productNotes.map((note) => (
              <li key={note.id}>
                <p><strong>{note.name}</strong>: {note.text}</p>
                <button className="btn" onClick={() => removeNote(product.id, note.id)}>Hapus</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}