import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() =>
    getFromStorage(STORAGE_KEYS.WISHLIST, []),
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  const addToWishlist = (product) => {
    setWishlist((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;

      toast.success(`${product.name} added to wishlist!`, {
        style: { borderRadius: '12px', background: '#8b5cf6', color: '#fff' },
      });

      return [...prev, product];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    toast('Removed from wishlist', {
      style: { borderRadius: '12px' },
    });
  };

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const clearWishlist = () => setWishlist([]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
};
