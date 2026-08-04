import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Grid3X3, List, Search, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductFilters, { sortOptions } from '../components/product/ProductFilters';
import ProductCard from '../components/product/ProductCard';
import ProductQuickView from '../components/product/ProductQuickView';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { useProducts } from '../hooks/useProducts';

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const {
    products,
    loading,
    filters,
    sortBy,
    setSortBy,
    updateFilter,
    resetFilters,
    page,
    setPage,
    totalPages,
    totalCount,
  } = useProducts();

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    if (category) updateFilter('category', category);
    if (search) updateFilter('search', search);
  }, []);

  return (
    <div className="pt-20 min-h-screen" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>
            All Products
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Showing {totalCount} results {filters.category && `in "${filters.category}"`}
          </p>
        </motion.div>

        <div className="relative mb-6">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2"
            size={18}
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            placeholder="Search products, brands..."
            value={filters.search}
            onChange={(event) => updateFilter('search', event.target.value)}
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl outline-none border focus:ring-2 focus:ring-sky-500/30 text-sm transition-all"
            style={{
              background: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          />
          {filters.search && (
            <button
              onClick={() => updateFilter('search', '')}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: 'var(--border-color)' }}
            >
              <X size={12} style={{ color: 'var(--text-muted)' }} />
            </button>
          )}
        </div>

        <div className="flex gap-8">
          <ProductFilters
            filters={filters}
            sortBy={sortBy}
            onFilter={updateFilter}
            onSort={setSortBy}
            onReset={resetFilters}
            totalCount={totalCount}
          />

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-3 justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="lg:hidden">
                  <ProductFilters
                    filters={filters}
                    sortBy={sortBy}
                    onFilter={updateFilter}
                    onSort={setSortBy}
                    onReset={resetFilters}
                    totalCount={totalCount}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {filters.category && (
                    <span
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white"
                      style={{ background: '#0ea5e9' }}
                    >
                      {filters.category}
                      <button onClick={() => updateFilter('category', '')}>
                        <X size={10} />
                      </button>
                    </span>
                  )}
                  {filters.minRating > 0 && (
                    <span
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white"
                      style={{ background: '#f59e0b' }}
                    >
                      {filters.minRating}+ stars
                      <button onClick={() => updateFilter('minRating', 0)}>
                        <X size={10} />
                      </button>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="px-3 py-2 rounded-xl text-sm border outline-none cursor-pointer"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <div
                  className="hidden sm:flex items-center rounded-xl overflow-hidden border"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  {[{ mode: 'grid', Icon: Grid3X3 }, { mode: 'list', Icon: List }].map(
                    ({ mode, Icon }) => (
                      <button
                        key={mode}
                        onClick={() => setViewMode(mode)}
                        className="p-2 transition-colors"
                        style={{
                          background: viewMode === mode ? '#0ea5e9' : 'var(--bg-card)',
                          color: viewMode === mode ? '#fff' : 'var(--text-muted)',
                        }}
                      >
                        <Icon size={16} />
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>

            {loading ? (
              <div
                className={`grid gap-5 ${
                  viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
                }`}
              >
                {Array(6)
                  .fill(0)
                  .map((_, index) => (
                    <ProductCardSkeleton key={index} />
                  ))}
              </div>
            ) : products.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
                <p
                  className="text-sm font-semibold uppercase tracking-[0.35em] mb-4"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Search
                </p>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  No products found
                </h3>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                >
                  Clear All Filters
                </button>
              </motion.div>
            ) : (
              <div
                className={`grid gap-5 ${
                  viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
                }`}
              >
                {products.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                <button
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl text-sm border transition-all disabled:opacity-40"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                    background: 'var(--bg-card)',
                  }}
                >
                  Previous
                </button>
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setPage(index + 1)}
                    className="w-9 h-9 rounded-xl text-sm font-semibold transition-all"
                    style={{
                      background:
                        page === index + 1
                          ? 'linear-gradient(135deg, #0ea5e9, #8b5cf6)'
                          : 'var(--bg-card)',
                      color: page === index + 1 ? '#fff' : 'var(--text-primary)',
                      border: page === index + 1 ? 'none' : '1px solid var(--border-color)',
                    }}
                  >
                    {index + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl text-sm border transition-all disabled:opacity-40"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                    background: 'var(--bg-card)',
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductsPage;
