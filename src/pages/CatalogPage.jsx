import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { categories } from '../data/products.js';
import { useShop } from '../context/ShopContext.jsx';
import { ProductCatalog } from '../utils/ProductCatalog.js';

// Показывает каталог автозапчастей с поиском, фильтрами и сортировкой.
export default function CatalogPage() {
  // Берем массив товаров и функцию сохранения поиска из общего состояния магазина.
  const { products, addRecentSearch } = useShop();
  // useSearchParams позволяет читать и менять параметры адресной строки.
  const [searchParams, setSearchParams] = useSearchParams();
  // query хранит текст из поля поиска; начальное значение берется из URL ?q=...            ХУКИ
  const [query, setQuery] = useState(searchParams.get('q') || '');
  // activeCategory хранит выбранную категорию; ее тоже можно открыть ссылкой через URL.
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'Все');
  // activeBrand хранит выбранный бренд в фильтре.
  const [activeBrand, setActiveBrand] = useState('Все');
  // sortMode хранит текущий способ сортировки.
  const [sortMode, setSortMode] = useState('featured');

  // brands собирает уникальные бренды из массива товаров.
  const brands = useMemo(
    // Set убирает дубли, а "Все" добавляется первым пунктом.
    () => ['Все', ...new Set(products.map((product) => product.brand))],
    // Пересчет нужен только если изменился массив products.
    [products],
  );

  // ProductCatalog содержит методы поиска, фильтрации и сортировки.
  const catalog = useMemo(() => new ProductCatalog(products), [products]);

  // visibleProducts — это итоговый список товаров, который реально отображается на странице.
  const visibleProducts = useMemo(
    () =>
      // search применяет поиск, категорию, бренд и сортировку.
      catalog.search({
        query,
        category: activeCategory,
        brand: activeBrand,
        sortMode,
      }),
    // При изменении любого фильтра список товаров пересчитывается.
    [activeBrand, activeCategory, catalog, query, sortMode],
  );

  // Применяет поисковую строку и сохраняет ее в URL.
  function handleSearch(event) {
    // Отменяем стандартное поведение формы, чтобы страница не перезагружалась.
    event.preventDefault();
    // Сохраняем запрос в историю поиска.
    addRecentSearch(query);

    // Готовим объект параметров для адресной строки.
    const nextParams = {};
    // Пустой поиск не добавляем в URL.
    if (query.trim()) {
      nextParams.q = query.trim();
    }
    // Категорию "Все" не записываем, потому что это значение по умолчанию.
    if (activeCategory !== 'Все') {
      nextParams.category = activeCategory;
    }
    // Обновляем URL, например /catalog?q=масло&category=Масла.
    setSearchParams(nextParams);
  }

  // Меняет категорию и сразу обновляет URL, чтобы фильтр можно было открыть ссылкой.
  function chooseCategory(category) {
    // Обновляем состояние выбранной категории.
    setActiveCategory(category);
    // Повторяем сбор параметров, чтобы URL соответствовал выбранному фильтру.
    const nextParams = {};
    if (query.trim()) {
      nextParams.q = query.trim();
    }
    if (category !== 'Все') {
      nextParams.category = category;
    }
    // Сохраняем выбранную категорию в адресной строке.
    setSearchParams(nextParams);
  }

  return (
    <section className="catalog-page" aria-labelledby="catalog-title">
      <div className="catalog-intro">
        <div>
          <span className="eyebrow">Каталог</span>
          <h1 id="catalog-title">Подбор автозапчастей</h1>
          <p>Оригинальные расходники и проверенные аналоги для популярных автомобилей.</p>
        </div>
        <div className="catalog-stat">
          <strong>{visibleProducts.length}</strong>
          <span>товаров найдено</span>
        </div>
      </div>

      <div className="catalog-layout">
        <aside className="filter-panel" aria-label="Фильтры каталога">
          <div className="filter-title">
            <Filter size={18} />
            <strong>Фильтры</strong>
          </div>

          <div className="filter-group">
            <span>Категории</span>
            {/* Каждая категория из массива превращается в кнопку фильтра. */}
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'is-active' : ''}
                onClick={() => chooseCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="filter-group">
            <span>Бренд</span>
            <select value={activeBrand} onChange={(event) => setActiveBrand(event.target.value)}>
              {/* Бренды строятся из массива товаров, поэтому список меняется вместе с данными. */}
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </label>
        </aside>

        <div className="catalog-main">
          <form className="catalog-toolbar" onSubmit={handleSearch}>
            <label className="search-form">
              <Search size={20} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Поиск по названию, артикулу или машине"
                aria-label="Поиск по каталогу"
              />
            </label>

            <label className="sort-select">
              <SlidersHorizontal size={18} />
              <select
                value={sortMode}
                onChange={(event) => setSortMode(event.target.value)}
                aria-label="Сортировка"
              >
                <option value="featured">Сначала рекомендуемые</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="rating">По рейтингу</option>
                <option value="stock">По наличию</option>
              </select>
            </label>

            <button className="primary-button" type="submit">
              Найти
            </button>
          </form>

          <div className="product-grid">
            {/* Каждый товар из отфильтрованного массива превращается в карточку товара. */}
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleProducts.length === 0 && (
            <div className="empty-state">
              <h2>Ничего не найдено</h2>
              <p>Попробуй сменить категорию, бренд или поисковую фразу.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
