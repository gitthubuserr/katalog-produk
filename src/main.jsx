import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './router.jsx'
import { CollectionProvider } from './context/CollectionProvider.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CollectionProvider>
      <RouterProvider router={router} />
    </CollectionProvider>
  </StrictMode>,
)