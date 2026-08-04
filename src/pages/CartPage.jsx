import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const CartPage = () => {
  const { cart, cartTotal, cartCount, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = cartTotal >= 50 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center px-4">
          <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 2, repeat: Infinity }} className="mb-6 flex justify-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: 'rgba(14, 165, 233, 0.12)' }}>
              <ShoppingBag size={44} color="#0ea5e9" />
            </div>
          </motion.div>
          <h2 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>
            Your cart is empty
          </h2>
          <p className="text-base mb-8 max-w-sm mx-auto" style={{ color: 'var(--text-muted)' }}>
            Looks like you haven&apos;t added anything yet. Explore our products!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/products')}
            className="px-8 py-4 rounded-2xl font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
          >
            <ShoppingBag className="inline mr-2" size={16} />
            Start Shopping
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
            Shopping Cart{' '}
            <span className="text-lg font-normal" style={{ color: 'var(--text-muted)' }}>
              ({cartCount} items)
            </span>
          </h1>
          <button onClick={clearCart} className="text-sm text-red-500 hover:underline flex items-center gap-1">
            <Trash2 size={14} /> Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  className="flex gap-5 p-5 rounded-2xl"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <Link to={`/products/${item.id}`} className="flex-shrink-0">
                    <img src={item.thumbnail} alt={item.name} className="w-24 h-24 rounded-xl object-cover" />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-xs font-medium mb-0.5" style={{ color: '#0ea5e9' }}>
                          {item.brand}
                        </p>
                        <Link to={`/products/${item.id}`}>
                          <h3
                            className="font-semibold text-sm line-clamp-1 hover:text-sky-500 transition-colors"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {item.name}
                          </h3>
                        </Link>
                        {item.selectedSize !== 'default' && (
                          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                            Size: {item.selectedSize}
                          </p>
                        )}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeFromCart(item.id, item.selectedSize)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors flex-shrink-0"
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center transition-colors"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center transition-colors"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <div
              className="rounded-2xl p-6 sticky top-24"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h2 className="text-lg font-bold mb-5" style={{ color: 'var(--text-primary)' }}>
                Order Summary
              </h2>

              <div className="flex gap-2 mb-5">
                <div className="relative flex-1">
                  <Gift
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    size={15}
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm border outline-none"
                    style={{
                      background: 'var(--bg-secondary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <button
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                >
                  Apply
                </button>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                  <span style={{ color: 'var(--text-primary)' }}>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                  <span style={{ color: shipping === 0 ? '#10b981' : 'var(--text-primary)' }}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>Tax (8%)</span>
                  <span style={{ color: 'var(--text-primary)' }}>{formatPrice(tax)}</span>
                </div>
                {cartTotal < 50 && (
                  <p className="text-xs p-2 rounded-lg" style={{ background: 'rgba(14,165,233,0.1)', color: '#0ea5e9' }}>
                    Add {formatPrice(50 - cartTotal)} more for free shipping.
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center py-4 mb-5" style={{ borderTop: '2px solid var(--border-color)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  Total
                </span>
                <span className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                  {formatPrice(total)}
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white text-sm"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
                  boxShadow: '0 8px 24px rgba(14,165,233,0.35)',
                }}
              >
                Proceed to Checkout <ArrowRight size={16} />
              </motion.button>

              <Link to="/products" className="block text-center text-sm mt-4 hover:underline" style={{ color: 'var(--text-muted)' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
