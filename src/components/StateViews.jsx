export function Loading() {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>Memuat data...</p>
    </div>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state" role="alert">
      <h2>Terjadi kesalahan</h2>
      <p>{message}</p>
      {onRetry && <button className="btn primary" onClick={onRetry}>Coba lagi</button>}
    </div>
  )
}

export function EmptyState({ title, children }) {
  return (
    <div className="state">
      <h2>{title}</h2>
      {children}
    </div>
  )
}