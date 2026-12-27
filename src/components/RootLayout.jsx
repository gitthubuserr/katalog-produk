import { Outlet, ScrollRestoration } from 'react-router'
import Navbar from './Navbar.jsx'
import { STUDENT } from '../config.js'

export default function RootLayout() {
  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten</a>
      <Navbar />
      <main id="konten" className="container">
        <Outlet />
      </main>
      <footer className="container footer">
        Dibuat oleh {STUDENT.name} ({STUDENT.nim}). Data: DummyJSON.
      </footer>
      <ScrollRestoration />
    </>
  )
}