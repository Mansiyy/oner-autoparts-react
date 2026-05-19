import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import CartItem from '../components/CartItem.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';

export default function FavoritesPage() {
  const { favorites, addToCart, toggleFavorite } = useShop();
  const [query, setQuery] = useState('');

  const visibleFavorites = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return favorites.filter((product) => product.name.toLowerCase().includes(normalized));
  }, [favorites, query]);

  function addAllToCart() {
    visibleFavorites.forEach((product) => addToCart(product.id));
  }

  function clearFavorites() {
    visibleFavorites.forEach((product) => toggleFavorite(product.id));
  }

  return (
    <section className="page list-page" aria-labelledby="favorites-title">
      <PageHeader title="Favorites" backTo="/catalog" />

      <div className="list-toolbar">
        <span>Saved for later.</span>
        <button type="button" onClick={addAllToCart} disabled={visibleFavorites.length === 0}>
          Add to cart all
        </button>
        <button type="button" onClick={clearFavorites} disabled={visibleFavorites.length === 0}>
          Clear all
        </button>
      </div>

      <label className="search-form small-search">
        <Search size={20} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
        />
      </label>

      <div className="list-stack">
        {visibleFavorites.map((product) => (
          <CartItem key={product.id} item={{ ...product, quantity: 1 }} compact />
        ))}
      </div>

      {visibleFavorites.length === 0 && (
        <div className="empty-state">
          <h2>No favorite products</h2>
          <p>Tap the heart on a product card to save it here.</p>
        </div>
      )}

      <button
        className="primary-button sticky-action"
        type="button"
        onClick={addAllToCart}
        disabled={visibleFavorites.length === 0}
      >
        Add to cart
      </button>
    </section>
  );
}
