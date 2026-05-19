import { Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

export default function ProductCard({ product }) {
  const { addToCart, isFavorite, toggleFavorite } = useShop();
  const favorite = isFavorite(product.id);

  return (
    <article className="product-card">
      <button
        className={`favorite-button ${favorite ? 'is-active' : ''}`}
        type="button"
        onClick={() => toggleFavorite(product.id)}
        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        title={favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart size={19} fill={favorite ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={product.name}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>

      <div className="product-card-body">
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <span className="product-meta">{product.colors} Colors</span>
        <div className="product-card-footer">
          <strong>{formatPrice(product.price)}</strong>
          <button
            className="small-add-button"
            type="button"
            onClick={() => addToCart(product.id)}
            aria-label={`Add ${product.name} to cart`}
            title="Add to cart"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
