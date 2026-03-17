import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { PrivateRoute } from '@/components/PrivateRoute'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import TaxonomyProductPage from '@/pages/TaxonomyProductPage'
import ProductMasterPage from '@/pages/ProductMasterPage'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute allowedRoles={['super_admin', 'admin_kga', 'admin_kwarda']}>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/taxonomy/product"
            element={
              <PrivateRoute allowedRoles={['super_admin', 'admin_kga', 'admin_kwarda']}>
                <TaxonomyProductPage taxonomy="product" title="Kategori Produk" />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/taxonomy/product_mitra"
            element={
              <PrivateRoute allowedRoles={['super_admin', 'admin_kga']}>
                <TaxonomyProductPage taxonomy="product_mitra" title="Kategori Produk Mitra" />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/product/anggota"
            element={
              <PrivateRoute allowedRoles={['super_admin', 'admin_kga']}>
                <ProductMasterPage type="anggota" />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/product/umum"
            element={
              <PrivateRoute allowedRoles={['super_admin', 'admin_kga']}>
                <ProductMasterPage type="umum" />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard/product/mitra"
            element={
              <PrivateRoute allowedRoles={['super_admin', 'admin_kga']}>
                <ProductMasterPage type="mitra" />
              </PrivateRoute>
            }
          />

          {/* TODO: Add more routes here */}
          {/* <Route path="/dashboard/products" element={<PrivateRoute><ProductsPage /></PrivateRoute>} /> */}
          {/* <Route path="/dashboard/orders" element={<PrivateRoute><OrdersPage /></PrivateRoute>} /> */}
          {/* etc... */}

          {/* Error Routes */}
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

function UnauthorizedPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">403</h1>
        <p className="text-gray-600 mb-6">You don't have permission to access this page</p>
        <a href="/dashboard" className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
          Back to Dashboard
        </a>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">404</h1>
        <p className="text-gray-600 mb-6">Page not found</p>
        <a href="/dashboard" className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
          Back to Dashboard
        </a>
      </div>
    </div>
  )
}

export default App
