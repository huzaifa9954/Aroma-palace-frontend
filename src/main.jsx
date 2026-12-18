import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './stores/UserContex.jsx'
import { ProductProvider } from './stores/ProductContex.jsx'
import { CartProvider } from './stores/CartContexAPI.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ProductProvider>
    </AuthProvider>

  </StrictMode>,
)
