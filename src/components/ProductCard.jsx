import { Link, useLocation } from 'react-router'
import FavoriteButton from './FavoriteButton.jsx'
import { formatCategory, formatPrice } from '../utils/products.js'

export default function ProductCard({ product }) {
  const location = useLocation()

  return (
    <li className="card">
      <img src={product.thumbnail} alt="" loading="lazy" width="300" height="300" />
      <div className="card-body">
        <p className="muted">{formatCategory(product.category)}</p>
        <h3>
          <Link to={`/produk/${product.id}`} state={{ from: location.pathname + location.search }}>
            {product.title}
          </Link>
        </h3>
        <p><strong>{formatPrice(product.price)}</strong> <span className="muted">★ {product.rating}</span></p>
        <FavoriteButton id={product.id} title={product.title} />
      </div>
    </li>
  )
}