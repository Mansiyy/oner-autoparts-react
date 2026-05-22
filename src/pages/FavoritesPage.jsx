import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import CartItem from '../components/CartItem.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';

// Показывает список избранных товаров и массовые действия с ними.
export default function FavoritesPage() {
  const { favorites, addToCart, toggleFavorite } = useShop();
  const [query, setQuery] = useState('');

  const visibleFavorites = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return favorites.filter((product) => product.name.toLowerCase().includes(normalized));
  }, [favorites, query]);

  // Добавляет все видимые избранные товары в корзину.
  function addAllToCart() {
    visibleFavorites.forEach((product) => addToCart(product.id));
  }

  // Удаляет все видимые товары из избранного.
  function clearFavorites() {
    visibleFavorites.forEach((product) => toggleFavorite(product.id));
  }

  return (
    <section className="narrow-page favorites-page" aria-labelledby="favorites-title">
      <PageHeader
        title="Избранное"
        subtitle="Сохраненные товары, к которым удобно вернуться позже"
        backTo="/catalog"
      />

      <div className="list-toolbar">
        <span id="favorites-title">{visibleFavorites.length} товаров</span>
        <button type="button" onClick={addAllToCart} disabled={visibleFavorites.length === 0}>
          В корзину
        </button>
        <button type="button" onClick={clearFavorites} disabled={visibleFavorites.length === 0}>
          Очистить
        </button>
      </div>

      <label className="search-form cart-search">
        <Search size={20} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск в избранном"
          aria-label="Поиск в избранном"
        />
      </label>

      <div className="cart-list">
        {visibleFavorites.map((product) => (
          <CartItem key={product.id} item={{ ...product, quantity: 1 }} compact />
        ))}
      </div>

      {visibleFavorites.length === 0 && (
        <div className="empty-state">
          <h2>Пока ничего нет</h2>
          <p>Нажми на сердечко в каталоге, чтобы сохранить товар.</p>
        </div>
      )}
    </section>
  );
}
