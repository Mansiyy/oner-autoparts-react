import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useShop } from '../context/ShopContext.jsx';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartCount, favoriteIds, ordersCount } = useShop();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <section className="page profile-page" aria-labelledby="profile-title">
      <PageHeader title="Profile" backTo="/catalog" />

      <div className="profile-top">
        <img src="/images/profile-avatar.svg" alt="Mansur Muginov" />
        <div>
          <h1 id="profile-title">Mansur Muginov</h1>
          <p>{user?.email || 'student@mail.com'}</p>
          <button type="button">Edit account</button>
        </div>
      </div>

      <div className="profile-list">
        <div>
          <span>Account details</span>
        </div>
        <div>
          <span>Cart items: {cartCount}</span>
        </div>
        <div>
          <span>Favorites: {favoriteIds.length}</span>
        </div>
        <div>
          <span>Orders: {ordersCount}</span>
        </div>
        <div>
          <span>Delivery information</span>
        </div>
        <div>
          <span>Payment information</span>
        </div>
        <div>
          <span>Privacy settings</span>
        </div>
      </div>

      <button className="logout-button" type="button" onClick={handleLogout}>
        <LogOut size={18} />
        Logout
      </button>
    </section>
  );
}
