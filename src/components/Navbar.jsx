import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useCollection } from '../context/CollectionContext.js'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false) // local state
  const { favorites } = useCollection()
  const close = () => setIsOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={close}>Etalase</Link>
        <button
          className="btn menu-toggle"
          aria-expanded={isOpen}
          aria-controls="menu-utama"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Tutup' : 'Menu'}
        </button>
        <nav id="menu-utama" className={isOpen ? 'menu open' : 'menu'} aria-label="Menu utama">
          <NavLink to="/" end onClick={close}>Beranda</NavLink>
          <NavLink to="/produk" onClick={close}>Produk</NavLink>
          <NavLink to="/favorit" onClick={close}>Favorit ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
  )
}