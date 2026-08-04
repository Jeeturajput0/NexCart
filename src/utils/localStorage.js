export const getFromStorage = (key, defaultValue = []) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('localStorage error:', e);
  }
};

export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('localStorage error:', e);
  }
};

export const STORAGE_KEYS = {
  CART: 'ek_cart',
  WISHLIST: 'ek_wishlist',
  USER: 'ek_user',
  AUTH: 'ek_auth',
  RECENTLY_VIEWED: 'ek_recently_viewed',
  THEME: 'ek_theme',
  ORDERS: 'ek_orders',
  DASHBOARD_ROLE: 'ek_dashboard_role',
  ADDRESSES: 'ek_addresses',
};
