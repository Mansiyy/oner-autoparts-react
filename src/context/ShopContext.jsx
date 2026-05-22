import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products.js';

const ShopContext = createContext(null);
const CART_KEY = 'oner-autoparts-cart';
const FAVORITES_KEY = 'oner-autoparts-favorites';
const SEARCHES_KEY = 'oner-autoparts-searches';
const ORDERS_KEY = 'oner-autoparts-orders';

// Безопасно читает сохраненные данные магазина из localStorage.
function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

// Создает стартовый заказ, чтобы страница истории не была пустой при первом запуске.
function createDefaultOrders() {
  return [
    {
      id: 'ORD-2405',
      date: '2026-05-18',
      status: 'Доставлен',
      total: 14580,
      address: 'Москва, ул. Тверская, 12',
      items: [
        { productId: 'brembo-brake-disc', quantity: 2 },
        { productId: 'bosch-aerotwin', quantity: 1 },
      ],
    },
  ];
}

// Хранит состояние каталога, корзины, избранного, поиска и заказов.
export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() =>
    readStorage(CART_KEY, [
      { productId: 'brembo-brake-disc', quantity: 1 },
      { productId: 'shell-helix-ultra', quantity: 1 },
    ]),
  );
  const [favoriteIds, setFavoriteIds] = useState(() =>
    readStorage(FAVORITES_KEY, ['brembo-brake-disc', 'varta-blue-dynamic']),
  );
  const [recentSearches, setRecentSearches] = useState(() =>
    readStorage(SEARCHES_KEY, ['тормозной диск', 'аккумулятор 60Ah', 'масло 5W-40']),
  );
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, createDefaultOrders()));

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
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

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

  // Проверяет, находится ли товар в избранном.
  const isFavorite = useCallback(
    (productId) => favoriteIds.some((id) => id === productId),
    [favoriteIds],
  );

  // Добавляет товар в избранное или удаляет его оттуда при повторном клике.
  const toggleFavorite = useCallback((productId) => {
    setFavoriteIds((current) =>
      current.some((id) => id === productId)
        ? current.filter((id) => id !== productId)
        : [productId, ...current],
    );
  }, []);

  // Добавляет товар в корзину или увеличивает количество, если товар уже есть.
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

  // Полностью удаляет выбранный товар из корзины.
  const removeFromCart = useCallback((productId) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
  }, []);

  // Увеличивает количество конкретного товара на одну штуку.
  const increaseQuantity = useCallback((productId) => {
    setCart((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  // Уменьшает количество товара и убирает его из корзины, если количество стало нулевым.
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

  // Сохраняет поисковый запрос в историю без дублей.
  const addRecentSearch = useCallback((term) => {
    const normalized = term.trim();

    if (!normalized) {
      return;
    }

    setRecentSearches((current) =>
      [
        normalized,
        ...current.filter((item) => item.toLowerCase() !== normalized.toLowerCase()),
      ].slice(0, 6),
    );
  }, []);

  // Очищает историю последних поисковых запросов.
  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  // Создает заказ из корзины, сохраняет его в истории и очищает корзину.
  const placeOrder = useCallback(
    ({ address, paymentMethod }) => {
      if (cartItems.length === 0) {
        return null;
      }

      const nextOrder = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        date: new Date().toISOString().slice(0, 10),
        status: 'В обработке',
        total: cartTotal,
        address,
        paymentMethod,
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      setOrders((current) => [nextOrder, ...current]);
      setCart([]);
      return nextOrder;
    },
    [cartItems, cartTotal],
  );

  const value = useMemo(
    () => ({
      products,
      cartItems,
      cartTotal,
      cartCount,
      favoriteIds,
      favorites,
      recentSearches,
      orders,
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
      orders,
      placeOrder,
      recentSearches,
      removeFromCart,
      toggleFavorite,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

// Дает компонентам доступ к состоянию магазина и проверяет наличие провайдера.
export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error('useShop must be used inside ShopProvider');
  }

  return context;
}
