import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/helpers';
import { useState } from 'react';

const ProductCard = ({ product, onQuickView, index = 0 }) => {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes?.[0] || 'default');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="product-card group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/products/${product.id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-800" style={{ height: '240px' }}>
          {!imgLoaded && <div className="skeleton absolute inset-0" />}
          <motion.img
            src={product.thumbnail}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onLoad={() => setImgLoaded(true)}
            style={{ opacity: imgLoaded ? 1 : 0 }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                NEW
              </span>
            )}
            {product.discount > 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)' }}>
                -{product.discount}%
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="absolute top-3 right-3 flex flex-col gap-2"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleWishlist}
                  className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm"
                  style={{ background: wishlisted ? '#ef4444' : 'rgba(255,255,255,0.9)' }}
                  title="Add to wishlist"
                >
                  <Heart size={15} fill={wishlisted ? '#fff' : 'none'} color={wishlisted ? '#fff' : '#1a1a1a'} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleQuickView}
                  className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm"
                  style={{ background: 'rgba(255,255,255,0.9)' }}
                  title="Quick view"
                >
                  <Eye size={15} color="#1a1a1a" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Low stock */}
          {product.stock <= 5 && (
            <div className="absolute bottom-3 left-3">
              <span className="px-2 py-1 rounded-full text-xs font-medium text-red-700 dark:text-red-400"
                style={{ background: 'rgba(239,68,68,0.15)' }}>
                Only {product.stock} left!
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-xs font-medium mb-1" style={{ color: '#0ea5e9' }}>{product.brand}</p>
          <h3 className="font-semibold text-sm mb-1 line-clamp-1" style={{ color: 'var(--text-primary)' }}>
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  fill={i < Math.floor(product.rating) ? '#f59e0b' : 'none'}
                  color={i < Math.floor(product.rating) ? '#f59e0b' : '#cbd5e1'}
                />
              ))}
            </div>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              ({product.reviews.toLocaleString()})
            </span>
          </div>

          {/* Price & Cart */}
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
              onClick={handleAddToCart}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white transition-all"
              style={{
                background: inCart
                  ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                  : 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
              }}
            >
              {inCart ? <Zap size={12} /> : <ShoppingCart size={12} />}
              {inCart ? 'Added' : 'Add'}
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
