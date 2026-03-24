import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/ui/ProtectedRoute'

import HomePage           from './pages/HomePage'
import LoginPage          from './pages/LoginPage'
import RegisterPage       from './pages/RegisterPage'
import ProductsPage       from './pages/ProductsPage'
import ProductDetailPage  from './pages/ProductDetailPage'
import CartPage           from './pages/CartPage'
import OrdersPage         from './pages/OrdersPage'
import ProfilePage        from './pages/ProfilePage'
import NotFoundPage       from './pages/NotFoundPage'

import AdminProductsPage    from './pages/admin/AdminProductsPage'
import AdminCategoriesPage  from './pages/admin/AdminCategoriesPage'
import AdminOrdersPage      from './pages/admin/AdminOrdersPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Public */}
          <Route index element={<HomePage />} />
          <Route path="login"    element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />

          {/* Customer – must be logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="cart"    element={<CartPage />} />
            <Route path="orders"  element={<OrdersPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Admin – must have ROLE_ADMIN */}
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="admin/products"   element={<AdminProductsPage />} />
            <Route path="admin/categories" element={<AdminCategoriesPage />} />
            <Route path="admin/orders"     element={<AdminOrdersPage />} />
          </Route>

          <Route path="404" element={<NotFoundPage />} />
          <Route path="*"   element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}