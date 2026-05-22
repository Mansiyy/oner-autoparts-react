import { Heart, LogOut, PackageCheck, ShoppingCart, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useShop } from '../context/ShopContext.jsx';

// Показывает личный кабинет и данные, которые зависят от авторизации.
export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartCount, favoriteIds, orders } = useShop();

  // Выходит из аккаунта и закрывает доступ к личным страницам.
  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <section className="profile-page" aria-labelledby="profile-title">
      <PageHeader title="Профиль" subtitle="Личный кабинет покупателя" backTo="/catalog" />

      <div className="profile-layout">
        <aside className="profile-card">
          <img src="/images/profile-avatar.svg" alt={user?.fullName || 'Профиль'} />
          <h1 id="profile-title">{user?.fullName}</h1>
          <p>{user?.email}</p>
          <span>{user?.phone}</span>

          <button className="logout-button" type="button" onClick={handleLogout}>
            <LogOut size={18} />
            Выйти
          </button>
        </aside>

        <div className="profile-main">
          <div className="profile-stats">
            <Link to="/cart">
              <ShoppingCart size={24} />
              <strong>{cartCount}</strong>
              <span>товаров в корзине</span>
            </Link>
            <Link to="/favorites">
              <Heart size={24} />
              <strong>{favoriteIds.length}</strong>
              <span>в избранном</span>
            </Link>
            <Link to="/orders">
              <PackageCheck size={24} />
              <strong>{orders.length}</strong>
              <span>заказов</span>
            </Link>
          </div>

          <div className="profile-section">
            <div className="profile-section-title">
              <UserRound size={21} />
              <h2>Данные покупателя</h2>
            </div>
            <div className="profile-table">
              <div>
                <span>Город</span>
                <strong>{user?.city}</strong>
              </div>
              <div>
                <span>E-mail</span>
                <strong>{user?.email}</strong>
              </div>
              <div>
                <span>Телефон</span>
                <strong>{user?.phone}</strong>
              </div>
              <div>
                <span>Последний вход</span>
                <strong>{new Date(user?.loggedAt).toLocaleString('ru-RU')}</strong>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-heading">
              <div>
                <span>Последние покупки</span>
                <h2>История заказов</h2>
              </div>
              <Link to="/orders">Все заказы</Link>
            </div>
            <div className="order-preview-list">
              {orders.slice(0, 3).map((order) => (
                <Link key={order.id} to="/orders" className="order-preview">
                  <strong>{order.id}</strong>
                  <span>{order.status}</span>
                  <small>{order.date}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
