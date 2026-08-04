import { motion } from 'framer-motion';
import {
  Badge,
  Bell,
  ChevronRight,
  CreditCard,
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  Star,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { roleLabels, useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/helpers';
import { getFromStorage, STORAGE_KEYS } from '../utils/localStorage';

const mockOrders = [
  {
    id: 'EK4X9F2A',
    date: 'Apr 10, 2025',
    total: 429.97,
    status: 'Delivered',
    items: 3,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&q=80',
  },
  {
    id: 'EK7B3C1D',
    date: 'Mar 22, 2025',
    total: 189.99,
    status: 'Shipped',
    items: 1,
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&q=80',
  },
  {
    id: 'EK2M8N5K',
    date: 'Feb 15, 2025',
    total: 699.98,
    status: 'Delivered',
    items: 2,
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=80&q=80',
  },
];

const statusColor = {
  Delivered: { bg: 'rgba(16,185,129,0.15)', text: '#10b981' },
  Shipped: { bg: 'rgba(14,165,233,0.15)', text: '#0ea5e9' },
  Processing: { bg: 'rgba(249,115,22,0.15)', text: '#f97316' },
};

const formatOrderDate = (value) => {
  if (!value) return 'Recently';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user: authUser, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const { cartCount } = useCart();

  const user = authUser || getFromStorage(STORAGE_KEYS.USER, null) || {
    name: 'Demo User',
    email: 'demo@ekshop.com',
    avatar: 'DU',
    role: 'customer',
    joined: new Date().toISOString(),
  };

  const orders = getFromStorage(STORAGE_KEYS.ORDERS, mockOrders);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const stats = [
    { label: 'Orders', value: orders.length, icon: Package, color: '#0ea5e9' },
    { label: 'Wishlist', value: wishlistCount, icon: Heart, color: '#ef4444' },
    { label: 'Cart Items', value: cartCount, icon: Package, color: '#8b5cf6' },
    { label: 'Points', value: '1,240', icon: Star, color: '#f59e0b' },
  ];

  const menuItems = [
    { icon: Package, label: 'My Orders', badge: orders.length, action: null },
    { icon: Heart, label: 'Wishlist', badge: wishlistCount, action: () => navigate('/wishlist') },
    { icon: MapPin, label: 'Addresses', badge: null, action: null },
    { icon: CreditCard, label: 'Payment Methods', badge: null, action: null },
    { icon: Bell, label: 'Notifications', badge: 3, action: null },
    { icon: Settings, label: 'Account Settings', badge: null, action: null },
  ];

  return (
    <div className="pt-20 min-h-screen" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl p-6 text-center"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)' }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-black text-white"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                {user.avatar || user.name.slice(0, 2).toUpperCase()}
              </div>
              <h2 className="text-lg font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
                {user.name}
              </h2>
              <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                {user.email}
              </p>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: 'rgba(14,165,233,0.12)', color: '#0ea5e9' }}
              >
                <Badge size={12} /> {roleLabels[user.role] || 'Customer'} Access
              </div>
              <button
                onClick={() => navigate(`/dashboard/${user.role || 'customer'}`)}
                className="mt-4 w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                Open Dashboard
              </button>
            </motion.div>

            <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              {menuItems.map(({ icon: Icon, label, badge, action }, index) => (
                <motion.button
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={action || undefined}
                  className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 border-b last:border-b-0"
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                >
                  <Icon size={17} style={{ color: '#0ea5e9' }} />
                  <span className="flex-1 text-left">{label}</span>
                  {badge !== null && badge > 0 && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold text-white" style={{ background: '#0ea5e9' }}>
                      {badge}
                    </span>
                  )}
                  <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
                </motion.button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium transition-colors text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                <LogOut size={17} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(({ label, value, icon: Icon, color }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl p-4 text-center"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ background: `${color}18` }}>
                    <Icon size={18} color={color} />
                  </div>
                  <p className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                    {value}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
                <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  Order History
                </h3>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {orders.length} total
                </span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                {(orders.length ? orders : mockOrders).slice(0, 5).map((order) => {
                  const status = statusColor[order.status] || statusColor.Processing;
                  const itemCount = Array.isArray(order.items) ? order.items.length : order.items;

                  return (
                    <div key={order.id} className="flex items-center gap-4 px-5 py-4">
                      <img
                        src={order.img || order.items?.[0]?.thumbnail}
                        alt=""
                        className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                        onError={(event) => {
                          event.target.src =
                            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&q=80';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-mono font-semibold" style={{ color: 'var(--text-primary)' }}>
                          #{order.id}
                        </p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {formatOrderDate(order.date)} · {itemCount} item{itemCount !== 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                          {formatPrice(order.total)}
                        </p>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ background: status.bg, color: status.text }}
                        >
                          {order.status || 'Processing'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl p-5"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <h3 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Personal Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', value: user.name },
                  { label: 'Email', value: user.email },
                  { label: 'Phone', value: '+1 (555) 000-0000' },
                  {
                    label: 'Member Since',
                    value: new Date(user.joined).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    }),
                  },
                ].map(({ label, value }) => (
                  <div key={label} className="p-3 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                    <p className="text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      {label}
                    </p>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
              <button
                className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                Edit Profile
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
