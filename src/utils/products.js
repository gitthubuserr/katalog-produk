const SORTERS = {
  'name-asc': (a, b) => a.title.localeCompare(b.title),
  'name-desc': (a, b) => b.title.localeCompare(a.title),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'rating-desc': (a, b) => b.rating - a.rating,
}

export const getStatus = (product) => (product.stock > 10 ? 'tersedia' : 'menipis')

export function filterProducts(products, { q = '', category = '', status = '', sort = 'name-asc' }) {
  const keyword = q.trim().toLowerCase()
  return products
    .filter(
      (p) =>
        (!keyword || `${p.title} ${p.brand ?? ''} ${p.description}`.toLowerCase().includes(keyword)) &&
        (!category || p.category === category) &&
        (!status || getStatus(p) === status),
    )
    .sort(SORTERS[sort] ?? SORTERS['name-asc'])
}

export function paginate(items, page, size) {
  const totalPages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(Math.max(1, page), totalPages)
  return { items: items.slice((current - 1) * size, current * size), current, totalPages }
}

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

export const formatCategory = (slug) =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())