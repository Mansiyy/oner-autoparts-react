import { ArrowRight, BadgePercent, Search, ShieldCheck, Truck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import WeatherBadge from '../components/WeatherBadge.jsx';
import { categories } from '../data/products.js';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';
import { ProductCatalog } from '../utils/ProductCatalog.js';

// Показывает главную страницу магазина с поиском, акциями и популярными товарами.
export default function HomePage() {
  const navigate = useNavigate();
  const { products, addToCart, addRecentSearch } = useShop();
  const [query, setQuery] = useState('');
  const catalog = useMemo(() => new ProductCatalog(products), [products]);
  const featuredProduct = catalog.getFeatured();

  const popularProducts = useMemo(
    () => products.filter((product) => product.rating >= 4.7).slice(0, 4),
    [products],
  );

  // Отправляет пользователя в каталог с уже введенным поисковым запросом.
  function handleHeroSearch(event) {
    event.preventDefault();
    addRecentSearch(query);
    navigate(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : '/catalog');
  }

  return (
    <section className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">Запчасти, масла и расходники</span>
          <h1>Автотовары для быстрого ремонта без лишней беготни</h1>
          <p>
            Подбери тормоза, аккумулятор, масло или фильтры по названию, категории и совместимости.
          </p>

          <form className="hero-search" onSubmit={handleHeroSearch}>
            <Search size={21} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например: аккумулятор, масло 5W-40, Bosch"
              aria-label="Поиск автозапчастей"
            />
            <button type="submit">Найти</button>
          </form>

          <div className="hero-actions">
            <Link to="/catalog" className="primary-button">
              Каталог
              <ArrowRight size={18} />
            </Link>
            <Link to={`/product/${featuredProduct.id}`} className="secondary-button">
              Товар дня
            </Link>
          </div>
        </div>

        <article className="hero-product">
          <img src={featuredProduct.image} alt={featuredProduct.name} />
          <div>
            <span>{featuredProduct.badge}</span>
            <h2>{featuredProduct.name}</h2>
            <p>{featuredProduct.description}</p>
            <div className="hero-product-footer">
              <strong>{formatPrice(featuredProduct.price)}</strong>
              <button type="button" onClick={() => addToCart(featuredProduct.id)}>
                В корзину
              </button>
            </div>
          </div>
        </article>
      </div>

      <div className="benefit-grid">
        <div className="benefit-item">
          <Truck size={22} />
          <strong>Доставка сегодня</strong>
          <span>по Москве и пунктам выдачи</span>
        </div>
        <div className="benefit-item">
          <ShieldCheck size={22} />
          <strong>Проверенные бренды</strong>
          <span>Bosch, Brembo, NGK, Varta</span>
        </div>
        <div className="benefit-item">
          <BadgePercent size={22} />
          <strong>Промокод STUDENT10</strong>
          <span>скидка в корзине</span>
        </div>
        <WeatherBadge />
      </div>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span>Основные разделы</span>
            <h2>Категории</h2>
          </div>
          <Link to="/catalog">Все товары</Link>
        </div>

        <div className="category-grid">
          {categories.slice(1).map((category) => (
            <Link key={category} to={`/catalog?category=${encodeURIComponent(category)}`}>
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span>Рейтинг и наличие</span>
            <h2>Популярные позиции</h2>
          </div>
          <Link to="/catalog">Перейти в каталог</Link>
        </div>

        <div className="product-grid">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </section>
  );
}
