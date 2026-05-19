import { Camera, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import WeatherBadge from '../components/WeatherBadge.jsx';
import { categories } from '../data/products.js';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';
import { ProductCatalog } from '../utils/ProductCatalog.js';

export default function CatalogPage() {
  const { products, addToCart, addRecentSearch } = useShop();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortMode, setSortMode] = useState('featured');

  const catalog = useMemo(() => new ProductCatalog(products), [products]);
  const featuredProduct = catalog.getFeatured();

  const visibleProducts = useMemo(() => {
    return catalog.search({
      query,
      category: activeCategory,
      sortMode,
    });
  }, [activeCategory, catalog, query, sortMode]);

  function handleSearch(event) {
    event.preventDefault();
    addRecentSearch(query);

    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  }

  return (
    <section className="page catalog-page" aria-labelledby="catalog-title">
      <div className="catalog-hero">
        <form className="search-form" onSubmit={handleSearch}>
          <Search size={22} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </form>
        <button
          className="camera-button"
          type="button"
          onClick={() => navigate('/search')}
          aria-label="Open search screen"
          title="Open search"
        >
          <Camera size={24} />
        </button>
      </div>

      <article className="featured-card">
        <img src={featuredProduct.image} alt={featuredProduct.name} />
        <div>
          <span>{featuredProduct.badge}</span>
          <h1 id="catalog-title">{featuredProduct.name}</h1>
          <p>{formatPrice(featuredProduct.price)}</p>
          <button type="button" onClick={() => addToCart(featuredProduct.id)}>
            Buy now
          </button>
        </div>
      </article>

      <div className="category-row" aria-label="Product categories">
        {categories.slice(0, 5).map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'is-active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <WeatherBadge />

      <div className="section-heading">
        <div>
          <span>{visibleProducts.length} products</span>
          <h2>New Products</h2>
        </div>
        <select
          value={sortMode}
          onChange={(event) => setSortMode(event.target.value)}
          aria-label="Sort products"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {visibleProducts.length === 0 && (
        <div className="empty-state">
          <h2>No products found</h2>
          <p>Try another search phrase or choose All categories.</p>
        </div>
      )}
    </section>
  );
}
