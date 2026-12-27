const BASE_URL = 'https://dummyjson.com'

async function request(path, { signal } = {}) {
  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.')
  }
  if (response.status === 404) throw new Error('Data tidak ditemukan.')
  if (!response.ok) throw new Error(`Gagal memuat data (kode ${response.status}).`)
  return response.json()
}

// limit=0 mengambil semua produk, sehingga search, filter, dan sort bisa digabung.
export const getProducts = (options) =>
  request('/products?limit=0', options).then((data) => data.products)

export const getProductById = (id, options) =>
  request(`/products/${encodeURIComponent(id)}`, options)