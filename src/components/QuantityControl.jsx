import { Minus, Plus, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext.jsx';

export default function QuantityControl({ productId, quantity }) {
  const { decreaseQuantity, increaseQuantity, removeFromCart } = useShop();

  return (
    <div className="quantity-control" aria-label="Quantity control">
      <button type="button" onClick={() => decreaseQuantity(productId)} aria-label="Decrease quantity">
        <Minus size={14} />
      </button>
      <span>{quantity}</span>
      <button type="button" onClick={() => increaseQuantity(productId)} aria-label="Increase quantity">
        <Plus size={14} />
      </button>
      <button
        type="button"
        className="trash-button"
        onClick={() => removeFromCart(productId)}
        aria-label="Remove from cart"
        title="Remove"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
