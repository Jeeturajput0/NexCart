import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Github, Twitter, Instagram, Mail, ArrowRight, Heart } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  const footerLinks = {
    Shop: [
      { label: 'All Products', to: '/products' },
      { label: 'Electronics', to: '/products?category=Electronics' },
      { label: 'Clothing', to: '/products?category=Clothing' },
      { label: 'Footwear', to: '/products?category=Footwear' },
    ],
    Account: [
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'Profile', to: '/profile' },
      { label: 'Orders', to: '/profile' },
    ],
    Support: [
      { label: 'Help Center', to: '#' },
      { label: 'Returns', to: '#' },
      { label: 'Shipping Info', to: '#' },
      { label: 'Track Order', to: '#' },
    ],
  };

  return (
    <footer style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                <Zap size={16} color="white" />
              </div>
              <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                ek<span style={{ color: '#0ea5e9' }}>Shop</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'var(--text-secondary)' }}>
              Premium products, unbeatable prices. Your one-stop destination for everything you love — crafted with passion and delivered with care.
            </p>
            {/* Newsletter */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>Newsletter</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm bg-transparent border outline-none focus:ring-2 focus:ring-sky-500/30"
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="px-4 py-2.5 rounded-xl text-white text-sm font-medium"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                  <ArrowRight size={16} />
                </motion.button>
              </form>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-secondary)' }}>
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm transition-colors hover:text-sky-500"
                      style={{ color: 'var(--text-muted)' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid var(--border-color)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {year} ekShop. Made with <Heart size={12} className="inline text-red-500" /> All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Github, Twitter, Instagram, Mail].map((Icon, i) => (
              <motion.a key={i} href="#" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ color: 'var(--text-muted)', background: 'var(--bg-secondary)' }}>
                <Icon size={15} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
