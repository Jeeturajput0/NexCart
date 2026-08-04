import { useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Box,
  ChevronDown,
  CreditCard,
  Gauge,
  Heart,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  Moon,
  Tag,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { roleLabels, useAuth } from '../../context/AuthContext';

const roleNavigation = {
  admin: [
    { label: 'Overview', icon: Gauge, to: '/dashboard/admin' },
    { label: 'Products', icon: Box, to: '/dashboard/admin#products' },
    { label: 'Orders', icon: Package, to: '/dashboard/admin#orders' },
    { label: 'Users', icon: Users, to: '/dashboard/admin#users' },
    { label: 'Coupons', icon: Tag, to: '/dashboard/admin#coupons' },
    { label: 'Analytics', icon: LayoutGrid, to: '/dashboard/admin#analytics' },
  ],
  vendor: [
    { label: 'Overview', icon: Gauge, to: '/dashboard/vendor' },
    { label: 'Catalog', icon: ShoppingBag, to: '/dashboard/vendor#catalog' },
    { label: 'Orders', icon: Package, to: '/dashboard/vendor#orders' },
    { label: 'Earnings', icon: Wallet, to: '/dashboard/vendor#earnings' },
    { label: 'Stock', icon: Box, to: '/dashboard/vendor#stock' },
  ],
  customer: [
    { label: 'Overview', icon: Gauge, to: '/dashboard/customer' },
    { label: 'Profile', icon: Users, to: '/dashboard/customer#profile' },
    { label: 'Orders', icon: Package, to: '/dashboard/customer#orders' },
    { label: 'Wishlist', icon: Heart, to: '/dashboard/customer#wishlist' },
    { label: 'Addresses', icon: Home, to: '/dashboard/customer#addresses' },
    { label: 'Payments', icon: CreditCard, to: '/dashboard/customer#payments' },
  ],
};

const quickActions = {
  admin: ['Review KPIs', 'Approve coupon', 'Update statuses'],
  vendor: ['Add product', 'Restock items', 'Export payout'],
  customer: ['Track order', 'Manage wishlist', 'Add address'],
};

const DashboardLayout = ({ role, title, subtitle, children }) => {
  const { user, logout, switchRole } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const roles = useMemo(
    () => (user?.roles?.length ? user.roles : user?.role ? [user.role] : []),
    [user],
  );

  const navItems = roleNavigation[role] ?? [];
  const availableActions = quickActions[role] ?? [];

  const handleRoleChange = (nextRole) => {
    switchRole(nextRole);
    navigate(`/dashboard/${nextRole}`);
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-3 px-5 py-4">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-2xl"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #f97316)' }}
        >
          <Zap size={18} color="white" />
        </div>
        <div>
          <p className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>
            ekShop OS
          </p>
          <p className="text-xs uppercase tracking-[0.24em]" style={{ color: 'var(--text-muted)' }}>
            Commerce Suite
          </p>
        </div>
      </Link>

      <div className="px-5 pt-4">
        <div
          className="rounded-3xl border p-4"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: '#0ea5e9' }}>
            Active Role
          </p>
          <h3 className="mt-2 text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            {roleLabels[role]}
          </h3>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            Premium workspace with role-aware tools and clean operational views.
          </p>
        </div>
      </div>

      <nav className="mt-6 flex-1 px-3">
        {navItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === `/dashboard/${role}`}
            onClick={() => setMobileOpen(false)}
            className="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all"
            style={({ isActive }) => ({
              background: isActive ? 'linear-gradient(135deg, rgba(14,165,233,0.15), rgba(249,115,22,0.14))' : 'transparent',
              color: isActive ? '#0ea5e9' : 'var(--text-secondary)',
            })}
          >
            <Icon size={17} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-5 pb-5">
        <div
          className="rounded-3xl border p-4"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: 'var(--text-muted)' }}>
            Quick Actions
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {availableActions.map((action) => (
              <span
                key={action}
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                {action}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="flex min-h-screen">
        <aside
          className="hidden w-76 border-r xl:block"
          style={{ borderColor: 'var(--border-color)', background: 'rgba(255,255,255,0.52)' }}
        >
          {SidebarContent}
        </aside>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/40 xl:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 240 }}
                className="fixed inset-y-0 left-0 z-50 w-[88vw] max-w-sm border-r xl:hidden"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-primary)' }}
              >
                <div className="flex items-center justify-end px-5 pt-5">
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl"
                    style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                  >
                    <X size={18} />
                  </button>
                </div>
                {SidebarContent}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b backdrop-blur-xl" style={{ borderColor: 'var(--border-color)', background: 'rgba(248,250,252,0.78)' }}>
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl xl:hidden"
                  style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                >
                  <Menu size={18} />
                </button>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: '#0ea5e9' }}>
                    {roleLabels[role]} Workspace
                  </p>
                  <h1 className="mt-1 text-2xl font-black sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                    {title}
                  </h1>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {subtitle}
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <label
                  className="flex min-w-[240px] items-center gap-3 rounded-2xl border px-4 py-3"
                  style={{ borderColor: 'var(--border-color)', background: 'var(--bg-card)' }}
                >
                  <Search size={16} style={{ color: 'var(--text-muted)' }} />
                  <input
                    readOnly
                    value=""
                    placeholder="Search products, orders, users..."
                    className="w-full bg-transparent text-sm outline-none"
                    style={{ color: 'var(--text-primary)' }}
                  />
                </label>

                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleTheme}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                  >
                    {isDark ? <Sun size={17} /> : <Moon size={17} />}
                  </button>
                  <button
                    className="relative flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                  >
                    <Bell size={17} />
                    <span
                      className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full"
                      style={{ background: '#f97316' }}
                    />
                  </button>
                  <div
                    className="flex items-center gap-3 rounded-2xl border px-3 py-2.5"
                    style={{ borderColor: 'var(--border-color)', background: 'var(--bg-card)' }}
                  >
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-black text-white"
                      style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                    >
                      {user?.avatar ?? 'DU'}
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {user?.name ?? 'Guest'}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {user?.email ?? 'guest@ekshop.com'}
                      </p>
                    </div>
                    <ChevronDown size={15} style={{ color: 'var(--text-muted)' }} />
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {roles.map((availableRole) => {
                  const active = availableRole === role;
                  return (
                    <button
                      key={availableRole}
                      onClick={() => handleRoleChange(availableRole)}
                      className="rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.18em]"
                      style={{
                        background: active ? '#0ea5e9' : 'var(--bg-card)',
                        color: active ? '#ffffff' : 'var(--text-secondary)',
                        border: active ? 'none' : `1px solid var(--border-color)`,
                      }}
                    >
                      {roleLabels[availableRole]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to="/"
                  className="rounded-full px-4 py-2 text-sm font-semibold"
                  style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)' }}
                >
                  View Storefront
                </Link>
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  style={{ background: '#111827', color: '#ffffff' }}
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              </div>
            </div>

            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
