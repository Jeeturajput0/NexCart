import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/helpers';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center px-4">
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="mb-6 flex justify-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: 'rgba(239, 68, 68, 0.12)' }}>
              <Heart size={44} color="#ef4444" />
            </div>
          </motion.div>
          <h2 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>
            Your wishlist is empty
          </h2>
          <p className="text-base mb-8 max-w-sm mx-auto" style={{ color: 'var(--text-muted)' }}>
            Save products you love for later. Click the heart icon on any product!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/products')}
            className="px-8 py-4 rounded-2xl font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #ef4444, #ec4899)' }}
          >
            Discover Products
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
            My Wishlist{' '}
            <span className="text-lg font-normal" style={{ color: 'var(--text-muted)' }}>
              ({wishlist.length})
            </span>
          </h1>
          <button onClick={clearWishlist} className="text-sm text-red-500 hover:underline flex items-center gap-1">
            <Trash2 size={14} /> Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence>
            {wishlist.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl overflow-hidden group"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div className="relative overflow-hidden" style={{ height: '220px' }}>
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-md"
                    style={{ background: '#ef4444' }}
                  >
                    <Heart size={14} fill="#fff" color="#fff" />
                  </motion.button>
                  {product.discount > 0 && (
                    <span
                      className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)' }}
                    >
                      -{product.discount}%
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <p className="text-xs font-medium mb-1" style={{ color: '#0ea5e9' }}>
                    {product.brand}
                  </p>
                  <Link to={`/products/${product.id}`}>
                    <h3
                      className="font-semibold text-sm line-clamp-1 hover:text-sky-500 transition-colors mb-3"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs ml-1.5 line-through" style={{ color: 'var(--text-muted)' }}>
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addToCart(product, product.sizes?.[0] || 'default')}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white"
                      style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                    >
                      <ShoppingCart size={12} /> Add
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
