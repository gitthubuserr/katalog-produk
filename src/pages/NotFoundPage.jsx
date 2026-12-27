import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { EmptyState } from '../components/StateViews.jsx'

export default function NotFoundPage() {
  useDocumentTitle('Halaman tidak ditemukan')
  return (
    <EmptyState title="404: Halaman tidak ditemukan">
      <Link className="btn primary" to="/">Kembali ke beranda</Link>
    </EmptyState>
  )
}