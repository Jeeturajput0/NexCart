import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const metrics = [
  { value: '200+', label: 'International Brands' },
  { value: '2,000+', label: 'Premium Products' },
  { value: '30,000+', label: 'Happy Customers' },
];

const floatingStars = [
  { top: '10%', left: '8%' },
  { top: '18%', right: '12%' },
  { bottom: '18%', left: '14%' },
  { bottom: '12%', right: '16%' },
];

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="pt-24 pb-10" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 lg:px-14 lg:py-14"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(248,250,252,0.92) 100%)',
            border: '1px solid rgba(15, 23, 42, 0.06)',
            boxShadow: '0 24px 80px rgba(15, 23, 42, 0.08)',
          }}
        >
          <div
            className="absolute inset-y-0 right-0 hidden lg:block w-[42%]"
            style={{
              background:
                'radial-gradient(circle at center, rgba(15,23,42,0.08) 0%, transparent 65%)',
            }}
          />

          {floatingStars.map((star, index) => (
            <motion.div
              key={index}
              className="absolute hidden lg:block text-black"
              style={star}
              animate={{ scale: [1, 1.14, 1], rotate: [0, 6, 0] }}
              transition={{ duration: 3 + index, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={20} fill="currentColor" />
            </motion.div>
          ))}

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative z-10">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.3em]"
                style={{ background: '#111111', color: '#ffffff' }}
              >
                <Star size={12} fill="currentColor" /> New Season
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="max-w-xl text-4xl font-black uppercase leading-[0.92] sm:text-5xl lg:text-6xl"
                style={{ color: '#09090b', letterSpacing: '-0.05em' }}
              >
                Find Clothes That Matches Your Style
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-5 max-w-lg text-sm leading-6 sm:text-base"
                style={{ color: '#52525b' }}
              >
                Browse through our bold mix of everyday essentials, statement pieces, and
                premium fashion made to upgrade your wardrobe without the guesswork.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <button
                  onClick={() => navigate('/products')}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
                  style={{ background: '#111111' }}
                >
                  Shop Now <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => navigate('/products?category=Clothing')}
                  className="inline-flex items-center justify-center rounded-full border px-7 py-3 text-sm font-bold"
                  style={{ borderColor: '#d4d4d8', color: '#18181b', background: '#ffffff' }}
                >
                  Explore Clothing
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25 }}
                className="mt-8 grid max-w-2xl grid-cols-1 gap-5 border-t pt-6 sm:grid-cols-3"
                style={{ borderColor: '#e4e4e7' }}
              >
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-2xl font-black sm:text-3xl" style={{ color: '#09090b' }}>
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.24em]" style={{ color: '#71717a' }}>
                      {metric.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="relative z-10"
            >
              <div className="grid grid-cols-[0.88fr_1fr] gap-4">
                <div className="space-y-4 pt-10">
                  <div
                    className="overflow-hidden rounded-[1.8rem]"
                    style={{ boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12)' }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80"
                      alt="Fashion look one"
                      className="h-[300px] w-full object-cover"
                    />
                  </div>
                  <div
                    className="rounded-[1.8rem] p-4"
                    style={{ background: '#111111', color: '#ffffff' }}
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Signature Edit</p>
                    <p className="mt-2 text-lg font-black uppercase">Sharp Layers</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div
                    className="overflow-hidden rounded-[1.8rem]"
                    style={{ boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12)' }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80"
                      alt="Fashion look two"
                      className="h-[380px] w-full object-cover"
                    />
                  </div>
                  <div
                    className="flex items-center justify-between rounded-[1.6rem] px-5 py-4"
                    style={{ background: '#ffffff', border: '1px solid #e4e4e7' }}
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em]" style={{ color: '#71717a' }}>
                        Bestseller
                      </p>
                      <p className="mt-1 text-lg font-black uppercase" style={{ color: '#09090b' }}>
                        Tailored Streetwear
                      </p>
                    </div>
                    <div
                      className="rounded-full px-4 py-2 text-xs font-bold uppercase"
                      style={{ background: '#111111', color: '#ffffff' }}
                    >
                      30% Off
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
