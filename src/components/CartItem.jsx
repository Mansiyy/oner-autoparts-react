import { Link } from 'react-router-dom';
import QuantityControl from './QuantityControl.jsx';
import { formatPrice } from '../utils/currency.js';

// Показывает строку товара в корзине или списке избранного.
export default function CartItem({ item, compact = false }) {
  return (
    <article className={`cart-item ${compact ? 'is-compact' : ''}`}>
      <Link to={`/product/${item.id}`} className="cart-item-image" aria-label={item.name}>
        <img src={item.image} alt={item.name} />
      </Link>

      <div className="cart-item-info">
        <span>{item.brand}</span>
        <Link to={`/product/${item.id}`} className="cart-item-title">
          {item.name}
        </Link>
        <small>Артикул: {item.article}</small>
      </div>

      <strong>{formatPrice(item.price)}</strong>

      <QuantityControl productId={item.id} quantity={item.quantity} compact={compact} />

      <strong className="cart-item-total">{formatPrice(item.price * item.quantity)}</strong>
    </article>
  );
}
