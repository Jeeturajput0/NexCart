import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Headphones,
  RotateCcw,
  Shield,
  Star,
  TicketPercent,
  Truck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CategorySection from '../components/home/CategorySection';
import HeroSection from '../components/home/HeroSection';
import ProductCard from '../components/product/ProductCard';
import ProductQuickView from '../components/product/ProductQuickView';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { useProducts } from '../hooks/useProducts';

const brands = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'Calvin Klein'];

const perks = [
  { icon: Truck, title: 'Free Shipping', desc: 'Orders above $50' },
  { icon: RotateCcw, title: 'Easy Returns', desc: 'Simple 30-day returns' },
  { icon: Shield, title: 'Secure Checkout', desc: 'Protected payment flow' },
  { icon: Headphones, title: '24/7 Support', desc: 'Always ready to help' },
];

const styleTiles = [
  {
    title: 'Casual',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=900&q=80',
    path: '/products?category=Clothing',
    size: 'large',
  },
  {
    title: 'Formal',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80',
    path: '/products?category=Clothing',
    size: 'large',
  },
  {
    title: 'Party',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&q=80',
    path: '/products?category=Accessories',
    size: 'wide',
  },
  {
    title: 'Gym',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80',
    path: '/products?category=Footwear',
    size: 'wide',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    quote:
      'The fit, fabric, and packaging all felt premium. I found outfits that looked styled by a professional.',
  },
  {
    name: 'Alex K.',
    quote:
      'Quick delivery and the quality was better than I expected. This is now my first stop for wardrobe upgrades.',
  },
  {
    name: 'James L.',
    quote:
      'The collection feels modern and easy to mix. Every piece I ordered actually worked with what I already own.',
  },
];

const couponOffers = [
  {
    code: 'WELCOME10',
    title: 'First Order Bonus',
    discount: '10% OFF',
    description: 'Naye customers ke liye first purchase par instant discount.',
    note: 'Min. order $80',
  },
  {
    code: 'SAVE20',
    title: 'Weekend Deal',
    discount: '20% OFF',
    description: 'Fashion aur lifestyle picks par limited-time saving.',
    note: 'Min. order $150',
  },
  {
    code: 'FREESHIP',
    title: 'Free Delivery',
    discount: 'Shipping Free',
    description: 'Selected orders par delivery charge zero kar do.',
    note: 'Above $60',
  },
];

const SectionHeader = ({ eyebrow, title, subtitle, actionText, onAction }) => (
  <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
    <div>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.35em]" style={{ color: '#71717a' }}>
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-black uppercase sm:text-4xl" style={{ color: '#09090b' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm sm:text-base" style={{ color: '#52525b' }}>
          {subtitle}
        </p>
      )}
    </div>
    {actionText && (
      <button
        onClick={onAction}
        className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-bold uppercase tracking-[0.2em]"
        style={{ borderColor: '#d4d4d8', color: '#18181b', background: '#ffffff' }}
      >
        {actionText} <ArrowRight size={15} />
      </button>
    )}
  </div>
);

const HomePage = () => {
  const navigate = useNavigate();
  const { loading, allProducts } = useProducts();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [copiedCoupon, setCopiedCoupon] = useState('');

  const newArrivals = useMemo(
    () => allProducts.filter((product) => product.isNew).slice(0, 4),
    [allProducts],
  );
  const topSelling = useMemo(
    () =>
      [...allProducts]
        .sort((a, b) => b.reviews * b.rating - a.reviews * a.rating)
        .slice(0, 4),
    [allProducts],
  );

  const handleCopyCoupon = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCoupon(code);
      window.setTimeout(() => {
        setCopiedCoupon((currentCode) => (currentCode === code ? '' : currentCode));
      }, 1800);
    } catch {
      setCopiedCoupon(code);
    }
  };

  return (
    <>
      <HeroSection />

      <section style={{ background: '#111111' }}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 py-5 sm:px-6 lg:px-8">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-sm font-semibold uppercase tracking-[0.28em] text-white sm:text-base"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      <section className="py-8" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-[2rem] border p-5 sm:grid-cols-2 lg:grid-cols-4 lg:p-6" style={{ background: '#ffffff', borderColor: '#e7e5e4' }}>
            {perks.map((perk, index) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center gap-3 rounded-2xl px-3 py-3"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ background: '#111111', color: '#ffffff' }}
                >
                  <perk.icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-black uppercase" style={{ color: '#09090b' }}>
                    {perk.title}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em]" style={{ color: '#71717a' }}>
                    {perk.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Fresh Edit"
            title="New Arrivals"
            subtitle="New season silhouettes, clean layers, and elevated pieces designed for modern wardrobes."
            actionText="View All"
            onAction={() => navigate('/products')}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {loading
              ? Array(4)
                  .fill(0)
                  .map((_, index) => <ProductCardSkeleton key={index} />)
              : newArrivals.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-10" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px w-full" style={{ background: '#e7e5e4' }} />
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Most Wanted"
            title="Top Selling"
            subtitle="The pieces customers keep coming back for, from statement outerwear to best-loved essentials."
            actionText="Shop Bestsellers"
            onAction={() => navigate('/products')}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {loading
              ? Array(4)
                  .fill(0)
                  .map((_, index) => <ProductCardSkeleton key={index} />)
              : topSelling.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
          </div>
        </div>
      </section>

      <CategorySection />

      <section className="py-16 sm:py-20" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-[2rem] border px-5 py-8 sm:px-8 sm:py-10"
            style={{ background: '#efefee', borderColor: '#e7e5e4' }}
          >
            <SectionHeader
              eyebrow="Curated Looks"
              title="Browse By Dress Style"
              subtitle="Pick a vibe and jump straight into collections tailored for that look."
            />

            <div className="grid gap-4 md:grid-cols-2">
              {styleTiles.map((tile, index) => (
                <motion.button
                  key={tile.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  onClick={() => navigate(tile.path)}
                  className={`group relative overflow-hidden rounded-[1.6rem] text-left ${
                    tile.size === 'wide' ? 'md:col-span-1' : ''
                  }`}
                  style={{ minHeight: tile.size === 'large' ? '220px' : '190px' }}
                >
                  <img
                    src={tile.image}
                    alt={tile.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.35) 100%)',
                    }}
                  />
                  <div className="relative flex h-full items-start justify-between p-5">
                    <p className="text-xl font-black uppercase text-white sm:text-2xl">
                      {tile.title}
                    </p>
                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-white"
                      style={{ background: 'rgba(17,17,17,0.7)' }}
                    >
                      Explore
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section className="py-16 sm:py-20" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Coupons"
            title="Deals You Can Apply Today"
            subtitle="Checkout se pehle in coupon codes ko use karke extra savings unlock karo."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {couponOffers.map((offer, index) => (
              <motion.article
                key={offer.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[1.8rem] border p-6"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(17,17,17,1) 0%, rgba(39,39,42,1) 100%)',
                  borderColor: '#27272a',
                  color: '#ffffff',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: 'rgba(255,255,255,0.08)' }}
                  >
                    <TicketPercent size={20} />
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em]"
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fafaf9' }}
                  >
                    {offer.note}
                  </span>
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.32em] text-white/60">
                  {offer.title}
                </p>
                <h3 className="mt-3 text-3xl font-black uppercase">{offer.discount}</h3>
                <p className="mt-3 text-sm leading-6 text-white/75">{offer.description}</p>

                <div
                  className="mt-6 flex items-center justify-between gap-3 rounded-[1.2rem] border px-4 py-3"
                  style={{
                    borderColor: 'rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.04)',
                  }}
                >
                  <span className="text-sm font-black uppercase tracking-[0.22em]">
                    {offer.code}
                  </span>
                  <button
                    onClick={() => handleCopyCoupon(offer.code)}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ background: '#fafaf9', color: '#111111' }}
                  >
                    <Copy size={13} />
                    {copiedCoupon === offer.code ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section> */}

      <section className="py-16 sm:py-20" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Social Proof"
            title="Our Happy Customers"
            subtitle="Real feedback from shoppers who rebuilt their look with ekShop."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[1.6rem] border bg-white p-6"
                style={{ borderColor: '#e7e5e4', boxShadow: '0 20px 45px rgba(15, 23, 42, 0.05)' }}
              >
                <div className="flex items-center gap-1" style={{ color: '#f59e0b' }}>
                  {[...Array(5)].map((_, starIndex) => (
                    <Star key={starIndex} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 sm:text-base" style={{ color: '#3f3f46' }}>
                  {testimonial.quote}
                </p>
                <p className="mt-5 text-xs font-black uppercase tracking-[0.3em]" style={{ color: '#09090b' }}>
                  {testimonial.name}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-10" style={{ background: '#fafaf9' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10"
            style={{ background: '#111111', color: '#ffffff' }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-white/60">
                  Stay Updated
                </p>
                <h3 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                  Stay Up To Date About Our Latest Offers
                </h3>
              </div>
              <form
                onSubmit={(event) => event.preventDefault()}
                className="flex w-full max-w-xl flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="h-12 flex-1 rounded-full border-0 px-5 text-sm outline-none"
                  style={{ background: '#ffffff', color: '#18181b' }}
                />
                <button
                  type="submit"
                  className="h-12 rounded-full px-6 text-sm font-black uppercase tracking-[0.25em]"
                  style={{ background: '#fafaf9', color: '#111111' }}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </>
  );
};

export default HomePage;
