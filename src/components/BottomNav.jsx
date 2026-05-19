import { Heart, Home, ShoppingBag, UserCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';

export default function BottomNav() {
  const { cartCount, favoriteIds } = useShop();

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <NavLink to="/catalog" aria-label="Catalog">
        <Home size={24} />
      </NavLink>
      <NavLink to="/favorites" aria-label="Favorites" className="nav-with-counter">
        <Heart size={24} />
        {favoriteIds.length > 0 && <span>{favoriteIds.length}</span>}
      </NavLink>
      <NavLink to="/cart" aria-label="Cart" className="nav-with-counter">
        <ShoppingBag size={24} />
        {cartCount > 0 && <span>{cartCount}</span>}
      </NavLink>
      <NavLink to="/profile" aria-label="Profile">
        <UserCircle size={24} />
      </NavLink>
    </nav>
  );
}
