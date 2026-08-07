import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import DashboardLayout from './components/dashboard/DashboardLayout';
import RoleGate from './components/dashboard/RoleGate';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import VerifyOtpPage from './pages/VerifyOtpPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import AdminDashboardPage from './pages/dashboard/AdminDashboardPage';
import VendorDashboardPage from './pages/dashboard/VendorDashboardPage';
import CustomerDashboardPage from './pages/dashboard/CustomerDashboardPage';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <Toaster
                position="bottom-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    borderRadius: '16px',
                    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
                    fontSize: '14px',
                    background: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                  },
                }}
              />
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/verify-otp" element={<VerifyOtpPage />} />

                <Route path="/" element={<Layout><HomePage /></Layout>} />
                <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
                <Route path="/products/:id" element={<Layout><ProductDetailPage /></Layout>} />
                <Route path="/cart" element={<Layout><CartPage /></Layout>} />
                <Route path="/wishlist" element={<Layout><WishlistPage /></Layout>} />
                <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
                <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />

                <Route
                  path="/dashboard/admin"
                  element={
                    <RoleGate allow={['admin']}>
                      <DashboardLayout
                        role="admin"
                        title="Admin Control Room"
                        subtitle="Track platform growth, manage operational workflows, and monitor high-level commerce health."
                      >
                        <AdminDashboardPage />
                      </DashboardLayout>
                    </RoleGate>
                  }
                />
                <Route
                  path="/dashboard/vendor"
                  element={
                    <RoleGate allow={['vendor']}>
                      <DashboardLayout
                        role="vendor"
                        title="Vendor Operations"
                        subtitle="Manage your catalog, stock, earnings, and order flow from a premium workspace."
                      >
                        <VendorDashboardPage />
                      </DashboardLayout>
                    </RoleGate>
                  }
                />
                <Route
                  path="/dashboard/customer"
                  element={
                    <RoleGate allow={['customer']}>
                      <DashboardLayout
                        role="customer"
                        title="Customer Dashboard"
                        subtitle="Follow orders, manage saved items, and keep your shopping details organized."
                      >
                        <CustomerDashboardPage />
                      </DashboardLayout>
                    </RoleGate>
                  }
                />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
