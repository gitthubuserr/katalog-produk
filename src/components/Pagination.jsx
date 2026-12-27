export default function Pagination({ current, totalPages, onChange }) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Halaman hasil">
      <button className="btn" disabled={current === 1} onClick={() => onChange(current - 1)}>
        Sebelumnya
      </button>
      <span>Halaman {current} dari {totalPages}</span>
      <button className="btn" disabled={current === totalPages} onClick={() => onChange(current + 1)}>
        Berikutnya
      </button>
    </nav>
  )
}