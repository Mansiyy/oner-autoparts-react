import { Link } from 'react-router-dom';
import QuantityControl from './QuantityControl.jsx';
import { formatPrice } from '../utils/currency.js';

export default function CartItem({ item, compact = false }) {
  return (
    <article className={`list-card ${compact ? 'is-compact' : ''}`}>
      <Link to={`/product/${item.id}`} className="list-image-link" aria-label={item.name}>
        <img src={item.image} alt={item.name} />
      </Link>
      <div className="list-card-content">
        <Link to={`/product/${item.id}`} className="list-card-title">
          {item.name}
        </Link>
        <strong>{formatPrice(item.price)}</strong>
        <QuantityControl productId={item.id} quantity={item.quantity} />
      </div>
    </article>
  );
}
