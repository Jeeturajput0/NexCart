import { Link } from 'react-router-dom';
import { Box, Package, ShoppingBag, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const metrics = [
  { label: 'Total Orders', value: '128', icon: Package, color: '#0ea5e9' },
  { label: 'Products', value: '64', icon: Box, color: '#8b5cf6' },
  { label: 'Customers', value: '486', icon: Users, color: '#10b981' },
  { label: 'Revenue', value: '₹84,560', icon: ShoppingBag, color: '#f59e0b' },
];

const AdminDashboardPage = () => {
  const { user } = useAuth();
  return (
    <main className="min-h-screen pt-24 pb-12" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-sm text-sky-500 font-semibold">ADMIN DASHBOARD</p>
        <h1 className="text-3xl font-black mt-1" style={{ color: 'var(--text-primary)' }}>Welcome, {user?.name || 'Admin'}</h1>
        <p className="mt-2" style={{ color: 'var(--text-muted)' }}>Manage your store from one place.</p>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {metrics.map(({ label, value, icon: Icon, color }) => <article key={label} className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}><Icon size={22} style={{ color }} /><p className="text-2xl font-black mt-4" style={{ color: 'var(--text-primary)' }}>{value}</p><p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{label}</p></article>)}
        </section>
        <section className="rounded-2xl p-6 mt-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Quick actions</h2>
          <div className="flex flex-wrap gap-3 mt-4"><Link to="/products" className="rounded-xl px-4 py-2.5 font-semibold text-white" style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>Manage Products</Link><Link to="/profile" className="rounded-xl px-4 py-2.5 font-semibold border" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>My Profile</Link></div>
        </section>
      </div>
    </main>
  );
};

export default AdminDashboardPage;
