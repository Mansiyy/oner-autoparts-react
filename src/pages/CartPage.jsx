import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal } = useShop();
  const [query, setQuery] = useState('');
  const [voucher, setVoucher] = useState('');

  const filteredCart = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return cartItems.filter((item) => item.name.toLowerCase().includes(normalized));
  }, [cartItems, query]);

  const discount = voucher.trim().toUpperCase() === 'STUDENT10' ? Math.round(cartTotal * 0.1) : 0;
  const totalWithDiscount = Math.max(cartTotal - discount, 0);

  return (
    <section className="page list-page" aria-labelledby="cart-title">
      <PageHeader title="Cart" backTo="/catalog" />
      <p className="page-subtitle">Add more products to your cart!</p>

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
        {filteredCart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {filteredCart.length === 0 && (
        <div className="empty-state">
          <h2>Cart is empty</h2>
          <p>Add products from the catalog or change the search phrase.</p>
        </div>
      )}

      <div className="voucher-row">
        <input
          value={voucher}
          onChange={(event) => setVoucher(event.target.value)}
          placeholder="Enter code voucher"
          aria-label="Voucher code"
        />
        <button type="button">Apply</button>
      </div>

      <div className="total-row">
        <span>In total</span>
        <strong>{formatPrice(totalWithDiscount)}</strong>
      </div>
      {discount > 0 && <p className="discount-note">Student discount: {formatPrice(discount)}</p>}

      <button
        className="primary-button sticky-action"
        type="button"
        onClick={() => navigate('/checkout')}
        disabled={cartItems.length === 0}
      >
        Checkout
      </button>
    </section>
  );
}
