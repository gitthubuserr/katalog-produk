import { useCollection } from '../context/CollectionContext.js'

export default function FavoriteButton({ id, title }) {
  const { favorites, toggleFavorite } = useCollection()
  const isFavorite = favorites.includes(id)

  return (
    <button
      className={isFavorite ? 'btn favorite active' : 'btn favorite'}
      aria-pressed={isFavorite}
      aria-label={`Favorit: ${title}`}
      onClick={() => toggleFavorite(id)}
    >
      {isFavorite ? '♥ Tersimpan' : '♡ Favorit'}
    </button>
  )
}