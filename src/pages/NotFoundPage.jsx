import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg-secondary)' }}>
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
      <motion.div
        animate={{ rotate: [0, -5, 5, -5, 0], y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        className="text-xs font-semibold uppercase tracking-[0.35em] mb-6"
        style={{ color: 'var(--text-muted)' }}
      >
        Lost
      </motion.div>
      <h1 className="text-8xl font-black mb-3 gradient-text">404</h1>
      <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
        Page Not Found
      </h2>
      <p className="text-base mb-8" style={{ color: 'var(--text-muted)' }}>
        Oops! The page you&apos;re looking for doesn&apos;t exist. Maybe it went on a shopping spree?
      </p>
      <div className="flex gap-3 justify-center">
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl font-bold text-white text-sm"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
          >
            Go Home
          </motion.button>
        </Link>
        <Link to="/products">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl font-bold text-sm border"
            style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)', background: 'var(--bg-card)' }}
          >
            Shop Products
          </motion.button>
        </Link>
      </div>
    </motion.div>
  </div>
);

export default NotFoundPage;
