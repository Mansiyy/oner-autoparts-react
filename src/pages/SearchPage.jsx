import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';

// Показывает отдельный экран поиска и историю последних запросов.
export default function SearchPage() {
  const navigate = useNavigate();
  const { recentSearches, clearRecentSearches, addRecentSearch } = useShop();
  const [term, setTerm] = useState('');

  // Отправляет поисковый запрос в каталог.
  function submitSearch(event) {
    event.preventDefault();

    if (!term.trim()) {
      return;
    }

    addRecentSearch(term);
    navigate(`/catalog?q=${encodeURIComponent(term.trim())}`);
  }

  // Открывает каталог по одному из сохраненных запросов.
  function openRecentSearch(value) {
    addRecentSearch(value);
    navigate(`/catalog?q=${encodeURIComponent(value)}`);
  }

  return (
    <section className="narrow-page search-page" aria-labelledby="search-title">
      <PageHeader
        title="Поиск"
        subtitle="Найди товар по названию, бренду, артикулу или модели автомобиля"
        backTo="/catalog"
      />

      <form className="search-panel" onSubmit={submitSearch}>
        <Search size={22} />
        <input
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Например: Brembo, аккумулятор, Camry"
          aria-label="Поиск"
          autoFocus
        />
        {term && (
          <button type="button" onClick={() => setTerm('')} aria-label="Очистить поле">
            <X size={18} />
          </button>
        )}
      </form>

      <div className="search-heading">
        <h2 id="search-title">Недавние запросы</h2>
        <button type="button" onClick={clearRecentSearches} disabled={recentSearches.length === 0}>
          Очистить
        </button>
      </div>

      <div className="recent-list">
        {recentSearches.map((item) => (
          <button key={item} type="button" onClick={() => openRecentSearch(item)}>
            {item}
          </button>
        ))}
      </div>

      <button className="primary-button wide-button" type="button" onClick={submitSearch}>
        Найти в каталоге
      </button>
    </section>
  );
}
