import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Heart, User, Search, Moon, Sun,
  Menu, X, ChevronDown, Package, Zap
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Profile', to: '/profile' },
];

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: scrolled
            ? isDark ? 'rgba(10,10,15,0.92)' : 'rgba(255,255,255,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
          boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.4 }}
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                <Zap size={16} color="white" />
              </motion.div>
              <span className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                ek<span style={{ color: '#0ea5e9' }}>Shop</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-xl text-sm font-medium transition-all ${isActive ? 'text-sky-500' : ''}`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? '#0ea5e9' : 'var(--text-secondary)',
                    background: isActive ? 'rgba(14,165,233,0.1)' : 'transparent',
                  })}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hidden sm:flex"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Search size={18} />
              </motion.button>

              {/* Theme */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div key={isDark ? 'dark' : 'light'}
                    initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}>
                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              {/* Wishlist */}
              <Link to="/wishlist">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="relative w-9 h-9 rounded-xl flex items-center justify-center" style={{ color: 'var(--text-secondary)' }}>
                  <Heart size={18} />
                  {wishlistCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-xs flex items-center justify-center font-bold"
                      style={{ background: '#ef4444', fontSize: '10px' }}>
                      {wishlistCount}
                    </motion.span>
                  )}
                </motion.div>
              </Link>

              {/* Cart */}
              <Link to="/cart">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="relative w-9 h-9 rounded-xl flex items-center justify-center" style={{ color: 'var(--text-secondary)' }}>
                  <ShoppingCart size={18} />
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-xs flex items-center justify-center font-bold"
                      style={{ background: '#0ea5e9', fontSize: '10px' }}>
                      {cartCount}
                    </motion.span>
                  )}
                </motion.div>
              </Link>

              {/* User */}
              <Link to="/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center ml-1 text-white"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                  <User size={16} />
                </motion.div>
              </Link>

              {/* Hamburger */}
              <button onClick={() => setMobileOpen(true)} className="md:hidden ml-1 w-9 h-9 rounded-xl flex items-center justify-center" style={{ color: 'var(--text-secondary)' }}>
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSearchOpen(false)}>
            <motion.form
              initial={{ scale: 0.9, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSearch}
              className="w-full max-w-2xl flex items-center rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: 'var(--bg-card)' }}>
              <div className="flex items-center flex-1 px-5 py-4 gap-3">
                <Search size={20} style={{ color: 'var(--text-muted)' }} />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search products, brands, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-base"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
              <button type="submit" className="px-6 py-4 font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                Search
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 p-6 flex flex-col"
              style={{ background: 'var(--bg-card)' }}>
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  ek<span style={{ color: '#0ea5e9' }}>Shop</span>
                </span>
                <button onClick={() => setMobileOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--bg-secondary)' }}>
                  <X size={18} />
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl font-medium text-sm"
                    style={({ isActive }) => ({
                      background: isActive ? 'rgba(14,165,233,0.1)' : 'transparent',
                      color: isActive ? '#0ea5e9' : 'var(--text-secondary)',
                    })}>
                    {link.label}
                  </NavLink>
                ))}
                <NavLink to="/wishlist" onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-2"
                  style={{ color: 'var(--text-secondary)' }}>
                  <Heart size={16} /> Wishlist {wishlistCount > 0 && <span className="ml-auto text-xs px-2 py-0.5 rounded-full text-white" style={{ background: '#ef4444' }}>{wishlistCount}</span>}
                </NavLink>
                <NavLink to="/cart" onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-2"
                  style={{ color: 'var(--text-secondary)' }}>
                  <ShoppingCart size={16} /> Cart {cartCount > 0 && <span className="ml-auto text-xs px-2 py-0.5 rounded-full text-white" style={{ background: '#0ea5e9' }}>{cartCount}</span>}
                </NavLink>
              </nav>
              <div className="mt-auto">
                <button onClick={() => { toggleTheme(); setMobileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  <span className="text-sm">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
