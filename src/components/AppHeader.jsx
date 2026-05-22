import { Heart, LogOut, Search, ShoppingCart, UserCircle } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useShop } from '../context/ShopContext.jsx';

// Показывает верхнюю навигацию и меняет кнопки в зависимости от авторизации.
export default function AppHeader() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartCount, favoriteIds } = useShop();

  // Завершает сессию пользователя и возвращает его на главную страницу.
  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="app-header">
      <NavLink to="/" className="brand" aria-label="На главную">
        <span className="brand-mark">O</span>
        <div>
          <strong>ONER.RU</strong>
          <small>автотовары</small>
        </div>
      </NavLink>

      <nav className="main-nav" aria-label="Основная навигация">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/orders">История заказов</NavLink>
        <NavLink to="/profile">Профиль</NavLink>
      </nav>

      <div className="header-actions">
        <NavLink to="/search" className="header-icon-button" aria-label="Поиск">
          <Search size={20} />
        </NavLink>
        <NavLink to="/favorites" className="header-icon-button counter-link" aria-label="Избранное">
          <Heart size={20} />
          {favoriteIds.length > 0 && <span>{favoriteIds.length}</span>}
        </NavLink>
        <NavLink to="/cart" className="header-icon-button counter-link" aria-label="Корзина">
          <ShoppingCart size={20} />
          {cartCount > 0 && <span>{cartCount}</span>}
        </NavLink>

        {user ? (
          <button className="user-chip" type="button" onClick={handleLogout}>
            <UserCircle size={19} />
            <span>{user.name}</span>
            <LogOut size={16} />
          </button>
        ) : (
          <NavLink to="/login" className="login-link">
            Войти
          </NavLink>
        )}
      </div>
    </header>
  );
}
