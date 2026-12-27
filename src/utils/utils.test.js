import { describe, expect, it } from 'vitest'
import { filterProducts, paginate } from './products.js'
import { validateNote } from './validateNote.js'

const data = [
  { title: 'Beta', description: 'kursi', category: 'furniture', price: 20, rating: 4, stock: 50 },
  { title: 'Alpha', description: 'meja', category: 'furniture', price: 30, rating: 5, stock: 3 },
  { title: 'Gamma', description: 'parfum', category: 'beauty', price: 10, rating: 3, stock: 20 },
]
const titles = (list) => list.map((p) => p.title)

describe('filterProducts', () => {
  it('menggabungkan search, filter, dan sort', () => {
    expect(titles(filterProducts(data, { category: 'furniture', sort: 'price-asc' }))).toEqual(['Beta', 'Alpha'])
    expect(titles(filterProducts(data, { q: 'MEJA' }))).toEqual(['Alpha'])
    expect(titles(filterProducts(data, { status: 'menipis' }))).toEqual(['Alpha'])
  })
  it('tidak mengubah data asli', () => {
    filterProducts(data, {})
    expect(data[0].title).toBe('Beta')
  })
})

describe('paginate', () => {
  it('membatasi nomor halaman yang tidak valid', () => {
    expect(paginate([1, 2, 3], 99, 2)).toEqual({ items: [3], current: 2, totalPages: 2 })
  })
})

describe('validateNote', () => {
  it('menolak input kosong atau terlalu pendek', () => {
    expect(Object.keys(validateNote({ name: '', text: 'pendek' }))).toEqual(['name', 'text'])
    expect(validateNote({ name: 'Budi', text: 'Catatan yang cukup panjang' })).toEqual({})
  })
})