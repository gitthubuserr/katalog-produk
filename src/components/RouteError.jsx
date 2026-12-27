import { ErrorMessage } from './StateViews.jsx'

export default function RouteError() {
  return (
    <main className="container">
      <ErrorMessage message="Halaman gagal ditampilkan." onRetry={() => window.location.reload()} />
    </main>
  )
}