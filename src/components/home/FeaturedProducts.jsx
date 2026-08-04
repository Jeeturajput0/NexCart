import { motion } from 'framer-motion';
import ProductCard from '../product/ProductCard';
import { ProductCardSkeleton } from '../ui/Skeleton';

const FeaturedProducts = ({ products, loading, onQuickView }) => {
  return (
    <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#8b5cf6' }}>✨ Hand-picked for you</p>
          <h2 className="text-4xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>Featured Products</h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Our editors' selection of the finest products across every category.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? Array(8).fill(0).map((_, i) => <ProductCardSkeleton key={i} />)
            : products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} onQuickView={onQuickView} />
            ))
          }
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
