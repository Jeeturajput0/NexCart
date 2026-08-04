import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Heart, Star, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/helpers';

const ProductQuickView = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [imgIndex, setImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'default');

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 20 }}
          className="rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          style={{ background: 'var(--bg-card)', boxShadow: 'var(--shadow-xl)' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Images */}
            <div className="relative bg-gray-100 dark:bg-gray-800" style={{ minHeight: '320px' }}>
              <motion.img
                key={imgIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[imgIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
                style={{ minHeight: '320px' }}
              />
              {product.images.length > 1 && (
                <>
                  <button onClick={() => setImgIndex((prev) => (prev - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={() => setImgIndex((prev) => (prev + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md">
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {product.images.map((_, i) => (
                  <button key={i} onClick={() => setImgIndex(i)}
                    className="w-1.5 h-1.5 rounded-full transition-all"
                    style={{ background: i === imgIndex ? '#0ea5e9' : 'rgba(255,255,255,0.5)' }} />
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="p-6 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#0ea5e9' }}>{product.brand}</p>
                  <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{product.name}</h2>
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <X size={18} style={{ color: 'var(--text-secondary)' }} />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill={i < Math.floor(product.rating) ? '#f59e0b' : 'none'} color={i < Math.floor(product.rating) ? '#f59e0b' : '#cbd5e1'} />
                  ))}
                </div>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>({product.reviews.toLocaleString()})</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{formatPrice(product.price)}</span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-sm line-through" style={{ color: 'var(--text-muted)' }}>{formatPrice(product.originalPrice)}</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ background: '#ef4444' }}>-{product.discount}%</span>
                  </>
                )}
              </div>

              <p className="text-sm leading-relaxed mb-5 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>{product.description}</p>

              {/* Sizes */}
              {product.sizes && product.sizes.length > 1 && (
                <div className="mb-5">
                  <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                        style={{
                          background: selectedSize === size ? '#0ea5e9' : 'transparent',
                          color: selectedSize === size ? '#fff' : 'var(--text-secondary)',
                          borderColor: selectedSize === size ? '#0ea5e9' : 'var(--border-color)',
                        }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => addToCart(product, selectedSize)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                >
                  <ShoppingCart size={16} /> Add to Cart
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleWishlist(product)}
                  className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all"
                  style={{
                    background: wishlisted ? '#ef4444' : 'transparent',
                    borderColor: wishlisted ? '#ef4444' : 'var(--border-color)',
                  }}
                >
                  <Heart size={18} fill={wishlisted ? '#fff' : 'none'} color={wishlisted ? '#fff' : 'var(--text-secondary)'} />
                </motion.button>
              </div>

              <Link to={`/products/${product.id}`} onClick={onClose}
                className="mt-3 flex items-center justify-center gap-1.5 text-sm font-medium transition-colors hover:underline"
                style={{ color: '#0ea5e9' }}>
                View Full Details <ExternalLink size={13} />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductQuickView;
