import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { ProductDetailSkeleton } from '../components/ui/Skeleton';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useProducts } from '../hooks/useProducts';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { formatPrice } from '../utils/helpers';

const mockReviews = [
  {
    id: 1,
    name: 'Alex Johnson',
    avatar: 'AJ',
    rating: 5,
    date: 'Jan 15, 2025',
    comment:
      'Absolutely love this product! The quality is outstanding and it exceeded all my expectations. Would definitely buy again.',
    verified: true,
  },
  {
    id: 2,
    name: 'Sarah Chen',
    avatar: 'SC',
    rating: 4,
    date: 'Feb 2, 2025',
    comment:
      'Great quality and fast shipping. The product is exactly as described. Only minor issue is the packaging could be better.',
    verified: true,
  },
  {
    id: 3,
    name: 'Marcus Williams',
    avatar: 'MW',
    rating: 5,
    date: 'Mar 8, 2025',
    comment:
      'Premium quality that justifies the price. Very happy with my purchase. This is now my go-to brand.',
    verified: false,
  },
];

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, getRelated, loading } = useProducts();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToRecentlyViewed } = useRecentlyViewed();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('description');

  const product = getProductById(id);
  const related = product ? getRelated(id, product.category) : [];
  const wishlisted = product ? isInWishlist(product.id) : false;
  const inCart = product ? isInCart(product.id) : false;

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0]?.toString() || 'default');
      addToRecentlyViewed(id);
      setActiveImg(0);
      setQuantity(1);
    }
  }, [product, id, addToRecentlyViewed]);

  if (loading) {
    return (
      <div className="pt-20">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
        <div className="text-center px-4">
          <p
            className="text-xs font-semibold uppercase tracking-[0.35em] mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            Missing
          </p>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Product Not Found
          </h2>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-3 rounded-xl text-white font-semibold"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm mb-8 hover:underline transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={15} /> Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div
              className="relative rounded-3xl overflow-hidden mb-4"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="w-full object-cover"
                  style={{ height: '460px' }}
                />
              </AnimatePresence>

              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImg((current) => (current - 1 + product.images.length) % product.images.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: 'rgba(255,255,255,0.9)' }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setActiveImg((current) => (current + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: 'rgba(255,255,255,0.9)' }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              <div className="absolute top-4 left-4 flex gap-2">
                {product.isNew && (
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                  >
                    NEW
                  </span>
                )}
                {product.discount > 0 && (
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)' }}
                  >
                    -{product.discount}%
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              {product.images.map((img, index) => (
                <motion.button
                  key={img}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveImg(index)}
                  className="w-24 h-24 rounded-xl overflow-hidden border-2 transition-all"
                  style={{
                    borderColor: activeImg === index ? '#0ea5e9' : 'var(--border-color)',
                    opacity: activeImg === index ? 1 : 0.65,
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: '#0ea5e9' }}>
              {product.brand}
            </p>
            <h1 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill={index < Math.floor(product.rating) ? '#f59e0b' : 'none'}
                    color={index < Math.floor(product.rating) ? '#f59e0b' : '#cbd5e1'}
                  />
                ))}
              </div>
              <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                {product.rating}
              </span>
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                ({product.reviews.toLocaleString()} reviews)
              </span>
              <button className="text-sm underline" style={{ color: '#0ea5e9' }}>
                Write a review
              </button>
            </div>

            <div
              className="flex items-center gap-4 mb-6 p-4 rounded-2xl"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <span className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg line-through" style={{ color: 'var(--text-muted)' }}>
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-sm font-bold text-white"
                    style={{ background: '#ef4444' }}
                  >
                    Save {formatPrice(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {product.colors && (
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
                  Color
                </p>
                <div className="flex gap-2">
                  {product.colors.map((color, index) => (
                    <motion.button
                      key={`${color}-${index}`}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 rounded-full border-2"
                      style={{ background: color, borderColor: index === 0 ? '#0ea5e9' : 'transparent' }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 1 && (
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
                  Size: <span className="text-sky-500">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <motion.button
                      key={size}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSize(size.toString())}
                      className="px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all"
                      style={{
                        background: selectedSize === size.toString() ? '#0ea5e9' : 'transparent',
                        color: selectedSize === size.toString() ? '#fff' : 'var(--text-secondary)',
                        borderColor:
                          selectedSize === size.toString() ? '#0ea5e9' : 'var(--border-color)',
                      }}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                Qty:
              </p>
              <div
                className="flex items-center rounded-xl border overflow-hidden"
                style={{ borderColor: 'var(--border-color)', background: 'var(--bg-card)' }}
              >
                <button
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="w-10 h-10 flex items-center justify-center text-lg font-bold transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
                  style={{ color: 'var(--text-primary)' }}
                >
                  -
                </button>
                <span className="w-12 text-center font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
                  className="w-10 h-10 flex items-center justify-center text-lg font-bold transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
                  style={{ color: 'var(--text-primary)' }}
                >
                  +
                </button>
              </div>
              <span className="text-xs" style={{ color: product.stock <= 5 ? '#ef4444' : 'var(--text-muted)' }}>
                {product.stock <= 5 ? `Only ${product.stock} left!` : `${product.stock} in stock`}
              </span>
            </div>

            <div className="flex gap-3 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addToCart(product, selectedSize, quantity)}
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white text-sm shadow-lg"
                style={{
                  background: inCart
                    ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                    : 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
                  boxShadow: inCart
                    ? '0 8px 24px rgba(34,197,94,0.3)'
                    : '0 8px 24px rgba(14,165,233,0.3)',
                }}
              >
                {inCart ? <Check size={16} /> : <ShoppingCart size={16} />}
                {inCart ? 'Added to Cart!' : 'Add to Cart'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleWishlist(product)}
                className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all"
                style={{
                  background: wishlisted ? '#ef4444' : 'transparent',
                  borderColor: wishlisted ? '#ef4444' : 'var(--border-color)',
                }}
              >
                <Heart
                  size={20}
                  fill={wishlisted ? '#fff' : 'none'}
                  color={wishlisted ? '#fff' : 'var(--text-secondary)'}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center border-2"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
              >
                <Share2 size={18} />
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { Icon: Truck, text: 'Free shipping over $50', color: '#0ea5e9' },
                { Icon: Shield, text: '2-year warranty', color: '#10b981' },
              ].map(({ Icon, text, color }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 p-3 rounded-xl"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
                >
                  <Icon size={16} color={color} />
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="rounded-3xl overflow-hidden mb-16"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex border-b" style={{ borderColor: 'var(--border-color)' }}>
            {['description', 'features', 'reviews'].map((tabName) => (
              <button
                key={tabName}
                onClick={() => setTab(tabName)}
                className="px-6 py-4 text-sm font-semibold capitalize transition-all relative"
                style={{ color: tab === tabName ? '#0ea5e9' : 'var(--text-muted)' }}
              >
                {tabName} {tabName === 'reviews' && `(${mockReviews.length})`}
                {tab === tabName && (
                  <motion.div
                    layoutId="tabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ background: '#0ea5e9' }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="p-8">
            <AnimatePresence mode="wait">
              {tab === 'description' && (
                <motion.div key="description" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {product.description}
                  </p>
                </motion.div>
              )}
              {tab === 'features' && (
                <motion.div key="features" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <ul className="space-y-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: 'rgba(14,165,233,0.15)' }}
                        >
                          <Check size={12} color="#0ea5e9" />
                        </div>
                        <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
              {tab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {mockReviews.map((review) => (
                    <div key={review.id} className="pb-6 last:pb-0" style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
                          style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                        >
                          {review.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                              {review.name}
                            </span>
                            {review.verified && (
                              <span
                                className="text-xs px-2 py-0.5 rounded-full"
                                style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}
                              >
                                Verified
                              </span>
                            )}
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              {review.date}
                            </span>
                          </div>
                          <div className="flex gap-0.5 mb-2">
                            {[...Array(5)].map((_, index) => (
                              <Star
                                key={index}
                                size={13}
                                fill={index < review.rating ? '#f59e0b' : 'none'}
                                color={index < review.rating ? '#f59e0b' : '#cbd5e1'}
                              />
                            ))}
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-black mb-8" style={{ color: 'var(--text-primary)' }}>
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((relatedProduct, index) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
