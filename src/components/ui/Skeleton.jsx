import { motion } from 'framer-motion';

const Skeleton = ({ className = '' }) => (
  <div className={`skeleton rounded-lg ${className}`} />
);

export const ProductCardSkeleton = () => (
  <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
    <Skeleton className="w-full h-56" />
    <div className="p-4 space-y-3">
      <Skeleton className="h-3 w-1/3" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-8 w-20 rounded-full" />
      </div>
    </div>
  </div>
);

export const ProductDetailSkeleton = () => (
  <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
    <div className="space-y-4">
      <Skeleton className="w-full h-96 rounded-2xl" />
      <div className="flex gap-3">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="w-24 h-24 rounded-xl" />)}
      </div>
    </div>
    <div className="space-y-5">
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-6 w-1/4" />
      <Skeleton className="h-20 w-full" />
      <div className="flex gap-3">
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-10 w-10 rounded-full" />)}
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-12 flex-1 rounded-xl" />
        <Skeleton className="h-12 w-12 rounded-xl" />
      </div>
    </div>
  </div>
);

export const HeroSkeleton = () => (
  <Skeleton className="w-full h-screen" />
);

export default Skeleton;
