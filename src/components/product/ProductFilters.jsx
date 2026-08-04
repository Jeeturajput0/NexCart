import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Star } from 'lucide-react';

const categories = ['All', 'Electronics', 'Clothing', 'Footwear', 'Accessories', 'Bags', 'Beauty', 'Sports'];

const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'discount', label: 'Best Discount' },
];

const ProductFilters = ({ filters, sortBy, onFilter, onSort, onReset, totalCount }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState({ category: true, price: true, rating: true });

  const toggle = (key) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <button onClick={() => toggle('category')} className="flex justify-between w-full items-center mb-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Category</h3>
          {expanded.category ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <AnimatePresence>
          {expanded.category && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
              <div className="space-y-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => onFilter('category', cat === 'All' ? '' : cat)}
                    className="w-full text-left px-3 py-2 rounded-xl text-sm transition-all"
                    style={{
                      background: (cat === 'All' ? filters.category === '' : filters.category === cat) ? 'rgba(14,165,233,0.12)' : 'transparent',
                      color: (cat === 'All' ? filters.category === '' : filters.category === cat) ? '#0ea5e9' : 'var(--text-secondary)',
                      fontWeight: (cat === 'All' ? filters.category === '' : filters.category === cat) ? 600 : 400,
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)' }} />

      {/* Price Range */}
      <div>
        <button onClick={() => toggle('price')} className="flex justify-between w-full items-center mb-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Price Range</h3>
          {expanded.price ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <AnimatePresence>
          {expanded.price && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
              <div className="px-1">
                <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                  <span>${filters.minPrice}</span>
                  <span>${filters.maxPrice}</span>
                </div>
                <input
                  type="range" min={0} max={3000} step={50}
                  value={filters.maxPrice}
                  onChange={(e) => onFilter('maxPrice', Number(e.target.value))}
                  className="w-full accent-sky-500"
                  style={{ accentColor: '#0ea5e9' }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)' }} />

      {/* Rating */}
      <div>
        <button onClick={() => toggle('rating')} className="flex justify-between w-full items-center mb-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Min Rating</h3>
          {expanded.rating ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <AnimatePresence>
          {expanded.rating && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
              <div className="space-y-1.5">
                {[0, 3, 3.5, 4, 4.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => onFilter('minRating', r)}
                    className="w-full text-left px-3 py-2 rounded-xl text-sm flex items-center gap-2 transition-all"
                    style={{
                      background: filters.minRating === r ? 'rgba(14,165,233,0.12)' : 'transparent',
                      color: filters.minRating === r ? '#0ea5e9' : 'var(--text-secondary)',
                    }}
                  >
                    {r === 0 ? 'All Ratings' : (
                      <>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={11} fill={i < r ? '#f59e0b' : 'none'} color={i < r ? '#f59e0b' : '#cbd5e1'} />
                        ))}
                        <span>{r}+ stars</span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)' }} />

      <button
        onClick={onReset}
        className="w-full py-2.5 rounded-xl text-sm font-medium border transition-all hover:bg-red-50 dark:hover:bg-red-950"
        style={{ borderColor: '#ef4444', color: '#ef4444' }}
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="rounded-2xl p-5 sticky top-24" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>Filters</h2>
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(14,165,233,0.12)', color: '#0ea5e9' }}>
              {totalCount} items
            </span>
          </div>
          <FilterContent />
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all"
          style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)', background: 'var(--bg-card)' }}
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-80 overflow-y-auto p-6"
              style={{ background: 'var(--bg-card)' }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Filters</h2>
                <button onClick={() => setMobileOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700">
                  <X size={18} />
                </button>
              </div>
              <FilterContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export { sortOptions };
export default ProductFilters;
