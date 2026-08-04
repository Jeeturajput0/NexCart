import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { customerDashboardData } from '../../data/dashboardData';
import { formatPrice } from '../../utils/helpers';

const cardStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border-color)',
  boxShadow: 'var(--shadow-sm)',
};

const CustomerDashboardPage = () => {
  const { cartTotal, cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const overview = customerDashboardData.overview.map((item) => {
    if (item.label === 'Wishlist') {
      return { ...item, value: String(wishlistCount).padStart(2, '0') };
    }
    if (item.label === 'Orders') {
      return { ...item, value: String(customerDashboardData.orders.length).padStart(2, '0') };
    }
    return item;
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {overview.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-[1.75rem] p-5"
            style={cardStyle}
          >
            <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: 'var(--text-muted)' }}>
              {item.label}
            </p>
            <h3 className="mt-3 text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
              {item.value}
            </h3>
            <p className="mt-2 text-sm font-semibold" style={{ color: item.tone }}>
              {item.change}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section id="orders" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            My Orders
          </h2>
          <div className="mt-5 space-y-3">
            {customerDashboardData.orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border p-4"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                      {order.item}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {order.id}
                    </p>
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(14,165,233,0.12)', color: '#0ea5e9' }}>
                    {order.status}
                  </span>
                </div>
                <p className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Estimated delivery: {order.eta}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="addresses" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Saved Addresses
          </h2>
          <div className="mt-5 space-y-3">
            {customerDashboardData.addresses.map((address) => (
              <div
                key={address.label}
                className="rounded-2xl border p-4"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                    {address.label}
                  </p>
                  {address.primary && (
                    <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981' }}>
                      Primary
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {address.line}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section id="wishlist" className="rounded-[2rem] p-6" style={cardStyle}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                Wishlist + Cart
              </h2>
              <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                Track saved favorites and active cart value in one place.
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {wishlistCount} saved
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {cartCount} items in cart
              </p>
            </div>
          </div>
          <div className="mt-6 rounded-[1.5rem] p-5" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.12), rgba(139,92,246,0.12))' }}>
            <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: '#0ea5e9' }}>
              Cart Total
            </p>
            <h3 className="mt-2 text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
              {formatPrice(cartTotal)}
            </h3>
          </div>
        </section>

        <section id="profile" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Recently Viewed
          </h2>
          <div className="mt-5 space-y-3">
            {customerDashboardData.recentlyViewed.map((product) => (
              <div key={product.id} className="flex items-center gap-3 rounded-2xl border p-3" style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}>
                <img src={product.thumbnail} alt={product.name} className="h-14 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                    {product.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {product.brand}
                  </p>
                </div>
                <p className="text-sm font-semibold" style={{ color: '#0ea5e9' }}>
                  {formatPrice(product.price)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CustomerDashboardPage;
