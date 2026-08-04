import { motion } from 'framer-motion';
import { adminDashboardData } from '../../data/dashboardData';

const sectionCardStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border-color)',
  boxShadow: 'var(--shadow-sm)',
};

const AdminDashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminDashboardData.overview.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-[1.75rem] p-5"
            style={sectionCardStyle}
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

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section id="analytics" className="rounded-[2rem] p-6" style={sectionCardStyle}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: '#0ea5e9' }}>
                Analytics
              </p>
              <h2 className="mt-2 text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
                Revenue Mix
              </h2>
            </div>
            <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(14,165,233,0.12)', color: '#0ea5e9' }}>
              Last 30 days
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {adminDashboardData.salesChannels.map((channel) => (
              <div key={channel.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>{channel.label}</span>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    {channel.value}%
                  </span>
                </div>
                <div className="h-3 rounded-full" style={{ background: 'var(--bg-secondary)' }}>
                  <div
                    className="h-3 rounded-full"
                    style={{
                      width: `${channel.value}%`,
                      background: 'linear-gradient(135deg, #0ea5e9, #f97316)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="coupons" className="rounded-[2rem] p-6" style={sectionCardStyle}>
          <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: '#8b5cf6' }}>
            Coupons
          </p>
          <h2 className="mt-2 text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
            Offer Center
          </h2>
          <div className="mt-6 space-y-3">
            {adminDashboardData.coupons.map((coupon) => (
              <div
                key={coupon.code}
                className="rounded-2xl border p-4"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                      {coupon.code}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {coupon.usage} redemptions
                    </p>
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981' }}>
                    {coupon.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section id="orders" className="rounded-[2rem] p-6 xl:col-span-2" style={sectionCardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Recent Orders
          </h2>
          <div className="mt-5 overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--border-color)' }}>
            {adminDashboardData.recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between gap-3 border-b px-4 py-4 last:border-b-0"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div>
                  <p className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                    {order.id}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {order.customer}
                  </p>
                </div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {order.total}
                </p>
                <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(249,115,22,0.12)', color: '#f97316' }}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="users" className="rounded-[2rem] p-6" style={sectionCardStyle}>
          <h2 className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
            Team Access
          </h2>
          <div className="mt-5 space-y-3">
            {adminDashboardData.users.map((user) => (
              <div
                key={user.name}
                className="rounded-2xl border p-4"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
              >
                <p className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                  {user.name}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>{user.role}</span>
                  <span style={{ color: '#10b981' }}>{user.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
