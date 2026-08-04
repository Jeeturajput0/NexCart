import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Cpu,
  Dumbbell,
  Footprints,
  ShoppingBag,
  Shirt,
  Sparkles,
  Watch,
} from 'lucide-react';

const categories = [
  {
    name: 'Electronics',
    icon: Cpu,
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.12)',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80',
    label: 'Smart picks',
  },
  {
    name: 'Clothing',
    icon: Shirt,
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.12)',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=80',
    label: 'Daily style',
  },
  {
    name: 'Footwear',
    icon: Footprints,
    color: '#f97316',
    bg: 'rgba(249,115,22,0.12)',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80',
    label: 'Fresh steps',
  },
  {
    name: 'Accessories',
    icon: Watch,
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.12)',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80',
    label: 'Finishers',
  },
  {
    name: 'Bags',
    icon: Briefcase,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.12)',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&q=80',
    label: 'Carry easy',
  },
  {
    name: 'Beauty',
    icon: Sparkles,
    color: '#f43f5e',
    bg: 'rgba(244,63,94,0.12)',
    img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80',
    label: 'Glow up',
  },
  {
    name: 'Sports',
    icon: Dumbbell,
    color: '#eab308',
    bg: 'rgba(234,179,8,0.12)',
    img: 'https://images.unsplash.com/photo-1601925228010-d52fd25ef98c?w=300&q=80',
    label: 'Active gear',
  },
  {
    name: 'All Products',
    icon: ShoppingBag,
    color: '#64748b',
    bg: 'rgba(100,116,139,0.12)',
    img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=300&q=80',
    label: 'See all',
  },
];

const CategorySection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24" style={{ background: '#fafaf9' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-start justify-between sm:flex-row sm:items-end"
        >
          <div>
            <p
              className="mb-2 text-sm font-semibold uppercase tracking-widest"
              style={{ color: '#0ea5e9' }}
            >
              Browse By
            </p>
            <h2 className="text-4xl font-black" style={{ color: '#09090b' }}>
              Categories
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base" style={{ color: '#52525b' }}>
              Har category ko card style me explore karo aur directly filtered products page par jao.
            </p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="mt-4 text-sm font-medium transition-colors hover:underline sm:mt-0"
            style={{ color: '#0ea5e9' }}
          >
            View All -&gt;
          </button>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                navigate(
                  category.name === 'All Products'
                    ? '/products'
                    : `/products?category=${category.name}`,
                )
              }
              className="group relative overflow-hidden rounded-2xl text-left"
              style={{ aspectRatio: '1/0.9' }}
            >
              <img
                src={category.img}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(145deg, ${category.color}88 0%, rgba(0,0,0,0.6) 100%)`,
                }}
              />

              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <span
                  className="w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white"
                  style={{ background: 'rgba(17,17,17,0.55)' }}
                >
                  {category.label}
                </span>

                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{ background: category.bg, backdropFilter: 'blur(4px)' }}
                  >
                    <category.icon size={15} color={category.color} />
                  </div>
                  <span className="text-sm font-bold text-white drop-shadow-sm sm:text-base">
                    {category.name}
                  </span>
                </div>
              </div>

              <motion.div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ border: `2px solid ${category.color}`, borderRadius: '16px' }}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
