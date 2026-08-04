import { createContext, useContext, useEffect, useReducer } from 'react';
import toast from 'react-hot-toast';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.selectedSize === action.payload.selectedSize,
      );

      if (exists) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id &&
            item.selectedSize === action.payload.selectedSize
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, quantity: action.payload.quantity || 1 },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !(
              item.id === action.payload.id &&
              item.selectedSize === action.payload.selectedSize
            ),
        ),
      };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) =>
              !(
                item.id === action.payload.id &&
                item.selectedSize === action.payload.selectedSize
              ),
          ),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id &&
          item.selectedSize === action.payload.selectedSize
            ? { ...item, quantity: action.payload.quantity }
            : item,
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: getFromStorage(STORAGE_KEYS.CART, []),
  });

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CART, state.items);
  }, [state.items]);

  const addToCart = (product, selectedSize, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, selectedSize, quantity } });
    toast.success(`${product.name} added to cart!`, {
      style: { borderRadius: '12px', background: '#0ea5e9', color: '#fff' },
    });
  };

  const removeFromCart = (id, selectedSize) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id, selectedSize } });
    toast.error('Item removed from cart', {
      style: { borderRadius: '12px' },
    });
  };

  const updateQuantity = (id, selectedSize, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, selectedSize, quantity } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const cartTotal = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const cartCount = state.items.reduce(
    (count, item) => count + item.quantity,
    0,
  );

  const isInCart = (id) => state.items.some((item) => item.id === id);

  return (
    <CartContext.Provider
      value={{
        cart: state.items,
        cartTotal,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
