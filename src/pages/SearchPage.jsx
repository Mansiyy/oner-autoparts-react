import { Camera, Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';

export default function SearchPage() {
  const navigate = useNavigate();
  const { recentSearches, clearRecentSearches, addRecentSearch } = useShop();
  const [term, setTerm] = useState('');

  function submitSearch(event) {
    event.preventDefault();

    if (!term.trim()) {
      return;
    }

    addRecentSearch(term);
    navigate(`/catalog?q=${encodeURIComponent(term.trim())}`);
  }

  function openRecentSearch(value) {
    addRecentSearch(value);
    navigate(`/catalog?q=${encodeURIComponent(value)}`);
  }

  return (
    <section className="page search-page" aria-labelledby="search-title">
      <PageHeader title="Search" backTo="/catalog" />

      <form className="search-form search-page-form" onSubmit={submitSearch}>
        <Search size={22} />
        <input
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search"
          aria-label="Search"
        />
      </form>

      <div className="search-heading">
        <h2 id="search-title">Recent searches</h2>
        <button type="button" onClick={clearRecentSearches} disabled={recentSearches.length === 0}>
          Clear all
        </button>
      </div>

      <div className="recent-list">
        {recentSearches.map((item) => (
          <button key={item} type="button" onClick={() => openRecentSearch(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="bottom-action-row">
        <button className="primary-button" type="button" onClick={submitSearch}>
          Search
        </button>
        <button className="camera-muted-button" type="button" aria-label="Camera search">
          <Camera size={24} />
        </button>
      </div>
    </section>
  );
}
