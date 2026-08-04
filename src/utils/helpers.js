export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

export const calculateDiscount = (original, current) =>
  Math.round(((original - current) / original) * 100);

export const truncateText = (text, maxLength = 100) =>
  text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;

export const generateStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return { full, half, empty };
};

export const formatRating = (rating, count) =>
  `${rating.toFixed(1)} (${count.toLocaleString()} reviews)`;

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-low': return sorted.sort((a, b) => a.price - b.price);
    case 'price-high': return sorted.sort((a, b) => b.price - a.price);
    case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest': return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    case 'discount': return sorted.sort((a, b) => b.discount - a.discount);
    default: return sorted;
  }
};

export const filterProducts = (products, filters) => {
  return products.filter((p) => {
    const matchCategory = !filters.category || p.category === filters.category;
    const matchPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
    const matchRating = p.rating >= filters.minRating;
    const matchSearch = !filters.search ||
      p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.brand.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.category.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(filters.search.toLowerCase()));
    return matchCategory && matchPrice && matchRating && matchSearch;
  });
};

export const getCategories = (products) =>
  ['All', ...new Set(products.map((p) => p.category))];

export const generateOrderId = () =>
  `EK${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
