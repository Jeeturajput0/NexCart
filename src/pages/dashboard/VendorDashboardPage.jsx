import { motion } from 'framer-motion';
import { vendorDashboardData } from '../../data/dashboardData';

const cardStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border-color)',
  boxShadow: 'var(--shadow-sm)',
};

const VendorDashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {vendorDashboardData.overview.map((item, index) => (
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
        <section id="catalog" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Product Catalog
          </h2>
          <div className="mt-5 overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--border-color)' }}>
            {vendorDashboardData.inventory.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-[1.4fr_0.8fr_0.6fr_0.8fr] items-center gap-3 border-b px-4 py-4 text-sm last:border-b-0"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {product.name}
                </p>
                <p style={{ color: 'var(--text-secondary)' }}>{product.price}</p>
                <p style={{ color: 'var(--text-secondary)' }}>{product.stock} pcs</p>
                <span
                  className="w-fit rounded-full px-3 py-1 text-xs font-bold"
                  style={{
                    background:
                      product.status === 'Healthy' ? 'rgba(16,185,129,0.12)' : 'rgba(249,115,22,0.12)',
                    color: product.status === 'Healthy' ? '#10b981' : '#f97316',
                  }}
                >
                  {product.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="earnings" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Earnings Snapshot
          </h2>
          <div className="mt-5 space-y-4">
            {vendorDashboardData.earnings.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border p-4"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--text-muted)' }}>
                  {metric.label}
                </p>
                <p className="mt-2 text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section id="orders" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Order Queue
          </h2>
          <div className="mt-5 space-y-3">
            {vendorDashboardData.orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border p-4"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                      {order.id}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {order.customer}
                    </p>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {order.amount}
                  </p>
                </div>
                <span className="mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(14,165,233,0.12)', color: '#0ea5e9' }}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="stock" className="rounded-[2rem] p-6" style={cardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Stock Health
          </h2>
          <div className="mt-5 space-y-4">
            {vendorDashboardData.inventory.map((product) => (
              <div key={`${product.id}-stock`}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>{product.name}</span>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    {product.stock}/40
                  </span>
                </div>
                <div className="h-3 rounded-full" style={{ background: 'var(--bg-secondary)' }}>
                  <div
                    className="h-3 rounded-full"
                    style={{
                      width: `${Math.min((product.stock / 40) * 100, 100)}%`,
                      background:
                        product.stock > 10
                          ? 'linear-gradient(135deg, #10b981, #0ea5e9)'
                          : 'linear-gradient(135deg, #f97316, #ef4444)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default VendorDashboardPage;
