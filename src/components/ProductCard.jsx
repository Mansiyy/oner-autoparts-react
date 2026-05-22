import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

// Рисует карточку товара и подключает действия избранного и корзины.
export default function ProductCard({ product }) {
  const { addToCart, isFavorite, toggleFavorite } = useShop();
  const favorite = isFavorite(product.id);

  return (
    <article className="product-card">
      <button
        className={`favorite-button ${favorite ? 'is-active' : ''}`}
        type="button"
        onClick={() => toggleFavorite(product.id)}
        aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        title={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      >
        <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={product.name}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>

      <div className="product-card-body">
        <div className="product-topline">
          <span>{product.brand}</span>
          <span className="rating-pill">
            <Star size={14} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        <p>{product.article}</p>

        <div className="product-card-footer">
          <div>
            <strong>{formatPrice(product.price)}</strong>
            <small>В наличии: {product.stock} шт.</small>
          </div>
          <button
            className="small-add-button"
            type="button"
            onClick={() => addToCart(product.id)}
            aria-label={`Добавить ${product.name} в корзину`}
            title="В корзину"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
