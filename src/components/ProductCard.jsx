import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

// Рисует карточку товара и подключает действия избранного и корзины.
export default function ProductCard({ product }) {
  // Из контекста магазина берем функции добавления в корзину и работы с избранным.
  const { addToCart, isFavorite, toggleFavorite } = useShop();
  // favorite показывает, выбран ли текущий товар как избранный.
  const favorite = isFavorite(product.id);

  return (
    <article className="product-card">
      <button
        // Если товар избранный, добавляется класс is-active для подсветки сердечка.
        className={`favorite-button ${favorite ? 'is-active' : ''}`}
        type="button"
        // При клике товар добавляется в избранное или удаляется оттуда.
        onClick={() => toggleFavorite(product.id)}
        // aria-label помогает доступности и показывает смысл кнопки.
        aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        title={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      >
        {/* fill закрашивает иконку, когда товар находится в избранном. */}
        <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
      </button>

      {/* Клик по фото открывает детальную страницу товара. */}
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={product.name}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>

      <div className="product-card-body">
        <div className="product-topline">
          {/* Бренд берется из объекта товара. */}
          <span>{product.brand}</span>
          <span className="rating-pill">
            <Star size={14} fill="currentColor" />
            {/* Рейтинг тоже приходит из массива products. */}
            {product.rating}
          </span>
        </div>

        {/* Название товара ведет на тот же маршрут деталей, что и фото. */}
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        {/* Артикул нужен для поиска и для реалистичной карточки автозапчасти. */}
        <p>{product.article}</p>

        <div className="product-card-footer">
          <div>
            {/* formatPrice переводит число в рублевый формат. */}
            <strong>{formatPrice(product.price)}</strong>
            <small>В наличии: {product.stock} шт.</small>
          </div>
          <button
            className="small-add-button"
            type="button"
            // В корзину передается id товара, остальное ShopContext найдет сам.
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
