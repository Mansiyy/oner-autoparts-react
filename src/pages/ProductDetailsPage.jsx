import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Navigate, useParams } from 'react-router-dom';
import { useMemo } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';
import { ProductCatalog } from '../utils/ProductCatalog.js';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { products, addToCart, isFavorite, toggleFavorite } = useShop();
  const catalog = useMemo(() => new ProductCatalog(products), [products]);
  const product = catalog.findById(productId);

  if (!product) {
    return <Navigate to="/catalog" replace />;
  }

  const favorite = isFavorite(product.id);

  return (
    <section className="page product-details-page" aria-labelledby="product-title">
      <PageHeader title="Product Details" backTo="/catalog" />

      <div className="details-image-card">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-info">
        <span>{product.category}</span>
        <h1 id="product-title">{product.name}</h1>
        <div className="rating-line">
          <Star size={18} fill="currentColor" />
          <strong>{product.rating}</strong>
          <span>{product.colors} colors available</span>
        </div>
        <p>{product.description}</p>
        <strong className="details-price">{formatPrice(product.price)}</strong>
      </div>

      <div className="details-actions">
        <button className="primary-button" type="button" onClick={() => addToCart(product.id)}>
          <ShoppingBag size={20} />
          Add to cart
        </button>
        <button
          className={`secondary-action-button ${favorite ? 'is-active' : ''}`}
          type="button"
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart size={20} fill={favorite ? 'currentColor' : 'none'} />
          {favorite ? 'Remove favorite' : 'Add to favorites'}
        </button>
      </div>
    </section>
  );
}
