import { Minus, Plus, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext.jsx';

// Дает пользователю управлять количеством товара в корзине.
export default function QuantityControl({ productId, quantity, compact = false }) {
  const { decreaseQuantity, increaseQuantity, removeFromCart } = useShop();

  if (compact) {
    return <span className="quantity-static">x{quantity}</span>;
  }

  return (
    <div className="quantity-control" aria-label="Управление количеством">
      <button type="button" onClick={() => decreaseQuantity(productId)} aria-label="Уменьшить">
        <Minus size={14} />
      </button>
      <span>{quantity}</span>
      <button type="button" onClick={() => increaseQuantity(productId)} aria-label="Увеличить">
        <Plus size={14} />
      </button>
      <button
        type="button"
        className="trash-button"
        onClick={() => removeFromCart(productId)}
        aria-label="Удалить из корзины"
        title="Удалить"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
