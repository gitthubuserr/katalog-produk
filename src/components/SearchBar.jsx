import { useEffect, useState } from 'react'

// Controlled input dengan jeda 300 ms (debounce) sebelum URL diperbarui.
export default function SearchBar({ value, onSearch }) {
  const [draft, setDraft] = useState(value)
  const [previous, setPrevious] = useState(value)
  const [sent, setSent] = useState(value)

  // Sinkronkan jika URL berubah dari luar (tombol Back atau Reset).
  if (value !== previous) {
    setPrevious(value)
    if (value !== sent) setDraft(value)
    setSent(value)
  }

  useEffect(() => {
    if (draft === value) return
    const timer = setTimeout(() => {
      setSent(draft)
      onSearch(draft)
    }, 300)
    return () => clearTimeout(timer)
  }, [draft, value, onSearch])

  return (
    <label className="field">
      <span>Cari produk</span>
      <input
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Nama, merek, atau deskripsi"
      />
    </label>
  )
}