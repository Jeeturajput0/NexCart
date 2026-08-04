import { useState, useEffect } from 'react';
import productsData from '../data/products.json';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

export const useRecentlyViewed = () => {
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    getFromStorage(STORAGE_KEYS.RECENTLY_VIEWED, [])
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewed);
  }, [recentlyViewed]);

  const addToRecentlyViewed = (productId) => {
    const product = productsData.find((p) => p.id === parseInt(productId));
    if (!product) return;
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 6);
    });
  };

  const clearRecentlyViewed = () => setRecentlyViewed([]);

  return { recentlyViewed, addToRecentlyViewed, clearRecentlyViewed };
};
