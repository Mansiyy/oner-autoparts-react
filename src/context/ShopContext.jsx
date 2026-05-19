import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products.js';

const ShopContext = createContext(null);
const CART_KEY = 'urbancart-cart';
const FAVORITES_KEY = 'urbancart-favorites';
const SEARCHES_KEY = 'urbancart-searches';
const ORDERS_KEY = 'urbancart-orders';

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() =>
    readStorage(CART_KEY, [
      { productId: 'adidas-forum-low', quantity: 1 },
      { productId: 'nike-air-max-270', quantity: 1 },
    ]),
  );
  const [favoriteIds, setFavoriteIds] = useState(() =>
    readStorage(FAVORITES_KEY, ['nike-air-max-270', 'urban-backpack', 'puma-classic-hoodie']),
  );
  const [recentSearches, setRecentSearches] = useState(() =>
    readStorage(SEARCHES_KEY, [
      'Nike Air Max 270',
      'Adidas Superstar',
      'Nike FLC Hoodie',
      'Converse Chuck 70',
      'Champion Beachshort',
      'Nike Air FT FLC Short',
    ]),
  );
  const [ordersCount, setOrdersCount] = useState(() => readStorage(ORDERS_KEY, 1));

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem(SEARCHES_KEY, JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(ordersCount));
  }, [ordersCount]);

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          return product ? { ...product, quantity: item.quantity } : null;
        })
        .filter(Boolean),
    [cart],
  );

  const favorites = useMemo(
    () => favoriteIds.map((id) => products.find((product) => product.id === id)).filter(Boolean),
    [favoriteIds],
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const isFavorite = useCallback(
    (productId) => favoriteIds.some((id) => id === productId),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((productId) => {
    setFavoriteIds((current) =>
      current.some((id) => id === productId)
        ? current.filter((id) => id !== productId)
        : [productId, ...current],
    );
  }, []);

  const addToCart = useCallback((productId, quantity = 1) => {
    setCart((current) => {
      const existingItem = current.find((item) => item.productId === productId);

      if (existingItem) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [{ productId, quantity }, ...current];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const increaseQuantity = useCallback((productId) => {
    setCart((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decreaseQuantity = useCallback((productId) => {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const addRecentSearch = useCallback((term) => {
    const normalized = term.trim();

    if (!normalized) {
      return;
    }

    setRecentSearches((current) => [
      normalized,
      ...current.filter((item) => item.toLowerCase() !== normalized.toLowerCase()),
    ].slice(0, 6));
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const placeOrder = useCallback(() => {
    if (cart.length === 0) {
      return false;
    }

    setOrdersCount((count) => count + 1);
    setCart([]);
    return true;
  }, [cart.length]);

  const value = useMemo(
    () => ({
      products,
      cartItems,
      cartTotal,
      cartCount,
      favoriteIds,
      favorites,
      recentSearches,
      ordersCount,
      isFavorite,
      toggleFavorite,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      addRecentSearch,
      clearRecentSearches,
      placeOrder,
    }),
    [
      addRecentSearch,
      addToCart,
      cartCount,
      cartItems,
      cartTotal,
      clearRecentSearches,
      decreaseQuantity,
      favoriteIds,
      favorites,
      increaseQuantity,
      isFavorite,
      ordersCount,
      placeOrder,
      recentSearches,
      removeFromCart,
      toggleFavorite,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error('useShop must be used inside ShopProvider');
  }

  return context;
}
