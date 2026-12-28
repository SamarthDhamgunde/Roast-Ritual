import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'roast-ritual-cart';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [toastMessage, setToastMessage] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage access errors
    }
  }, [items]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  };

  const addToCart = (product, options = {}) => {
    const sizeLabel = options.size?.label || 'Regular';
    const milkLabel = product.hasMilkOption ? options.milk?.label || 'Whole Milk' : null;
    const extraAddon = Boolean(options.extraAddon);
    const quantityToAdd = Math.max(1, Number(options.quantity) || 1);
    const unitPrice = Number(options.unitPrice ?? product.price);

    const cartKey = [product.id, sizeLabel, milkLabel || 'none', extraAddon ? 'extra' : 'std'].join('__');

    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.cartKey === cartKey);
      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + quantityToAdd } : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          imageClass: product.imageClass || 'object-center scale-100',
          size: sizeLabel,
          milk: milkLabel,
          extraAddon,
          unitPrice,
          quantity: quantityToAdd,
        },
      ];
    });

    showToast(`Added ${product.name} to bag`);
  };

  const updateQuantity = (cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (cartKey) => {
    setItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    return { itemCount, subtotal, gst, total };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...totals,
        toastMessage,
        dismissToast: () => setToastMessage(''),
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
