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
    // localStorage возвращает строку или null, если такого ключа нет.
    const value = localStorage.getItem(key);
    // JSON.parse нужен, потому что массивы и объекты хранятся в localStorage как строки.
    return value ? JSON.parse(value) : fallback;
  } catch {
    // При ошибке чтения возвращаем начальные данные, чтобы интерфейс не ломался.
    return fallback;
  }
}

// Создает стартовый заказ, чтобы страница истории не была пустой при первом запуске.
function createDefaultOrders() {
  // Начальный заказ нужен для демонстрации страницы истории при первом запуске.
  return [
    {
      // id выглядит как номер обычного заказа.
      id: 'ORD-2405',
      // Дата хранится строкой, чтобы ее удобно показывать в интерфейсе.
      date: '2026-05-18',
      // Статус показывает состояние заказа.
      status: 'Доставлен',
      // total — итоговая сумма заказа в рублях.
      total: 14580,
      // Адрес выводится на странице истории заказов.
      address: 'Москва, ул. Тверская, 12',
      // В заказе храним id товаров и количество, а полные данные берем из products.js.
      items: [
        { productId: 'brembo-brake-disc', quantity: 2 },
        { productId: 'bosch-aerotwin', quantity: 1 },
      ],
    },
  ];
}

// Хранит состояние каталога, корзины, избранного, поиска и заказов.
export function ShopProvider({ children }) {
  // cart хранит только productId и quantity, чтобы не дублировать весь объект товара.
  const [cart, setCart] = useState(() =>
    // Сначала пытаемся прочитать корзину из localStorage.
    readStorage(CART_KEY, [
      // Если сохраненной корзины нет, показываем стартовые позиции.
      { productId: 'brembo-brake-disc', quantity: 1 },
      { productId: 'shell-helix-ultra', quantity: 1 },
    ]),
  );
  // favoriteIds хранит id избранных товаров.
  const [favoriteIds, setFavoriteIds] = useState(() =>
    readStorage(FAVORITES_KEY, ['brembo-brake-disc', 'varta-blue-dynamic']),
  );
  // recentSearches хранит последние поисковые запросы пользователя.
  const [recentSearches, setRecentSearches] = useState(() =>
    readStorage(SEARCHES_KEY, ['тормозной диск', 'аккумулятор 60Ah', 'масло 5W-40']),
  );
  // orders хранит историю заказов.
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, createDefaultOrders()));

  // Каждый раз при изменении cart сохраняем корзину в браузере.
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Каждый раз при изменении favoriteIds сохраняем избранное.
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // Каждый раз при изменении recentSearches сохраняем историю поиска.
  useEffect(() => {
    localStorage.setItem(SEARCHES_KEY, JSON.stringify(recentSearches));
  }, [recentSearches]);

  // Каждый раз при изменении orders сохраняем историю заказов.
  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  // cartItems превращает короткую корзину productId + quantity в полные товары для отображения.
  const cartItems = useMemo(
    () =>
      cart
        // По каждому элементу корзины ищем полный товар в массиве products.
        .map((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          // Если товар найден, объединяем данные товара и количество из корзины.
          return product ? { ...product, quantity: item.quantity } : null;
        })
        // filter(Boolean) убирает null, если товар с таким id не найден.
        .filter(Boolean),
    // Пересчитываем cartItems только когда меняется cart.
    [cart],
  );

  // favorites превращает массив id избранных товаров в массив полных объектов товаров.
  const favorites = useMemo(
    () => favoriteIds.map((id) => products.find((product) => product.id === id)).filter(Boolean),
    [favoriteIds],
  );

  // cartTotal считает итоговую стоимость корзины.
  const cartTotal = useMemo(
    // reduce проходит по товарам и накапливает сумму price * quantity.
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );

  // cartCount считает общее количество товаров в корзине.
  const cartCount = useMemo(
    // Например, две позиции по 3 штуки дадут не 2, а 6.
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  // Проверяет, находится ли товар в избранном.
  const isFavorite = useCallback(
    // some возвращает true, если хотя бы один id совпал с productId.
    (productId) => favoriteIds.some((id) => id === productId),
    // Функция обновляется только при изменении favoriteIds.
    [favoriteIds],
  );

  // Добавляет товар в избранное или удаляет его оттуда при повторном клике.
  const toggleFavorite = useCallback((productId) => {
    // setFavoriteIds получает текущий массив избранных id.
    setFavoriteIds((current) =>
      // Если товар уже есть в избранном, удаляем его через filter.
      current.some((id) => id === productId)
        ? current.filter((id) => id !== productId)
        // Если товара нет, добавляем его id в начало массива.
        : [productId, ...current],
    );
  }, []);

  // Добавляет товар в корзину или увеличивает количество, если товар уже есть.
  const addToCart = useCallback((productId, quantity = 1) => {
    // setCart получает актуальное состояние корзины на момент клика.
    setCart((current) => {
      // Проверяем, есть ли в корзине товар с таким productId.
      const existingItem = current.find((item) => item.productId === productId);

      // Если товар уже есть, меняем только его количество.
      if (existingItem) {
        return current.map((item) =>
          // Нужному товару увеличиваем quantity.
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            // Остальные товары возвращаем без изменений.
            : item,
        );
      }

      // Если товара еще нет, добавляем новую позицию в начало корзины.
      return [{ productId, quantity }, ...current];
    });
  }, []);

  // Полностью удаляет выбранный товар из корзины.
  const removeFromCart = useCallback((productId) => {
    // Оставляем в корзине все товары, кроме товара с переданным productId.
    setCart((current) => current.filter((item) => item.productId !== productId));
  }, []);

  // Увеличивает количество конкретного товара на одну штуку.
  const increaseQuantity = useCallback((productId) => {
    // Проходим по корзине и изменяем только выбранную позицию.
    setCart((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  // Уменьшает количество товара и убирает его из корзины, если количество стало нулевым.
  const decreaseQuantity = useCallback((productId) => {
    // Сначала уменьшаем количество выбранного товара.
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
            : item,
        )
        // Потом удаляем позиции, у которых quantity стал 0.
        .filter((item) => item.quantity > 0),
    );
  }, []);

  // Сохраняет поисковый запрос в историю без дублей.
  const addRecentSearch = useCallback((term) => {
    // trim убирает пробелы в начале и конце строки.
    const normalized = term.trim();

    // Пустые строки в историю поиска не добавляем.
    if (!normalized) {
      return;
    }

    // Новый запрос ставим первым, старый дубль удаляем и ограничиваем историю шестью пунктами.
    setRecentSearches((current) =>
      [
        normalized,
        ...current.filter((item) => item.toLowerCase() !== normalized.toLowerCase()),
      ].slice(0, 6),
    );
  }, []);

  // Очищает историю последних поисковых запросов.
  const clearRecentSearches = useCallback(() => {
    // Пустой массив сразу очищает список на странице поиска.
    setRecentSearches([]);
  }, []);

  // Создает заказ из корзины, сохраняет его в истории и очищает корзину.
  const placeOrder = useCallback(
    ({ address, paymentMethod }) => {
      // Заказ нельзя создать без товаров.
      if (cartItems.length === 0) {
        return null;
      }

      // Формируем объект нового заказа из текущей корзины.
      const nextOrder = {
        // Номер заказа создается из текущего времени, поэтому он почти всегда уникален.
        id: `ORD-${Date.now().toString().slice(-6)}`,
        // Дату берем в ISO-формате и оставляем только год-месяц-день.
        date: new Date().toISOString().slice(0, 10),
        // Новый заказ получает стартовый статус.
        status: 'В обработке',
        // Сохраняем сумму на момент оформления.
        total: cartTotal,
        // Адрес приходит из формы оформления заказа.
        address,
        // Способ оплаты тоже приходит из формы.
        paymentMethod,
        // В заказ сохраняем id и количество каждого товара.
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      // Новый заказ добавляем в начало истории.
      setOrders((current) => [nextOrder, ...current]);
      // После успешного оформления корзина очищается.
      setCart([]);
      // Возвращаем заказ, чтобы страница могла показать сообщение.
      return nextOrder;
    },
    // Функция пересоздается, когда меняется состав корзины или итоговая сумма.
    [cartItems, cartTotal],
  );

  // value собирает все данные и функции магазина в один объект для ShopContext.
  const value = useMemo(
    () => ({
      // Исходный массив товаров.
      products,
      // Товары корзины с полными данными.
      cartItems,
      // Итоговая сумма корзины.
      cartTotal,
      // Количество товаров в корзине.
      cartCount,
      // Id избранных товаров.
      favoriteIds,
      // Полные данные избранных товаров.
      favorites,
      // История поиска.
      recentSearches,
      // История заказов.
      orders,
      // Функции действий магазина.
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
    // Если что-то из зависимостей изменилось, context value обновится.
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

  // Provider делает состояние магазина доступным для всех вложенных страниц и компонентов.
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

// Дает компонентам доступ к состоянию магазина и проверяет наличие провайдера.
export function useShop() {
  // Получаем value, который передал ShopProvider.
  const context = useContext(ShopContext);

  // Ошибка помогает быстро понять, если компонент оказался вне ShopProvider.
  if (!context) {
    throw new Error('useShop must be used inside ShopProvider');
  }

  // Возвращаем товары, корзину, избранное, заказы и функции действий.
  return context;
}
