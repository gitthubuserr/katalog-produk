import { createBrowserRouter } from 'react-router'
import RootLayout from './components/RootLayout.jsx'
import RouteError from './components/RouteError.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />, // layout utama: semua halaman di bawah ini bersarang (nested)
      errorElement: <RouteError />,
      children: [
        { index: true, element: <HomePage /> },
        {
          path: 'produk',
          children: [
            { index: true, element: <ProductsPage /> },
            { path: ':id', element: <ProductDetailPage /> }, // dynamic route
          ],
        },
        { path: 'favorit', element: <FavoritesPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)