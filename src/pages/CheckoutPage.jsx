import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, placeOrder } = useShop();
  const [message, setMessage] = useState('');

  function handleOrder() {
    const created = placeOrder();

    if (!created) {
      setMessage('Your cart is empty.');
      return;
    }

    setMessage('Order placed successfully.');
    window.setTimeout(() => navigate('/profile'), 700);
  }

  return (
    <section className="page list-page checkout-page" aria-labelledby="checkout-title">
      <PageHeader title="Checkout" backTo="/cart" />

      <div className="checkout-info">
        <div>
          <strong>Mansur Muginov</strong>
          <span>221b Baker St, Marylebone</span>
          <span>London, United Kingdom</span>
        </div>
      </div>

      <div className="checkout-info payment-line">
        <div className="card-circles" aria-hidden="true">
          <span />
          <span />
        </div>
        <strong>Master Card ending **68</strong>
      </div>

      <div className="list-stack">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {cartItems.length === 0 && (
        <div className="empty-state">
          <h2>No products to checkout</h2>
          <p>Return to catalog and add something to cart.</p>
        </div>
      )}

      <div className="total-row">
        <span>In total</span>
        <strong>{formatPrice(cartTotal)}</strong>
      </div>

      {message && (
        <div className="success-message">
          <CheckCircle2 size={18} />
          {message}
        </div>
      )}

      <button
        className="primary-button sticky-action"
        type="button"
        onClick={handleOrder}
        disabled={cartItems.length === 0}
      >
        Place order
      </button>
    </section>
  );
}
