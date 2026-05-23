import { Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react';
import { Navigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';
import { ProductCatalog } from '../utils/ProductCatalog.js';

// Показывает подробную карточку товара с описанием, совместимостью и покупкой.
export default function ProductDetailsPage() {
  // useParams достает productId из адреса /product/:productId.
  const { productId } = useParams();
  // Из магазина берем товары и действия для корзины и избранного.
  const { products, addToCart, isFavorite, toggleFavorite } = useShop();
  // quantity хранит количество, выбранное на странице товара.
  const [quantity, setQuantity] = useState(1);
  // Создаем объект каталога для поиска товара по id.
  const catalog = useMemo(() => new ProductCatalog(products), [products]);
  // Находим товар, который соответствует productId из URL.
  const product = catalog.findById(productId);

  // Если товар не найден, возвращаем пользователя обратно в каталог.
  if (!product) {
    return <Navigate to="/catalog" replace />;
  }

  // Проверяем, добавлен ли этот товар в избранное.
  const favorite = isFavorite(product.id);

  // Уменьшает количество товара на странице, но не дает уйти ниже 1.
  function decreaseDetailsQuantity() {
    // Math.max защищает от значения 0 и отрицательных чисел.
    setQuantity((current) => Math.max(current - 1, 1));
  }

  // Увеличивает количество товара перед добавлением в корзину.
  function increaseDetailsQuantity() {
    // Используем callback-форму setState, чтобы брать самое свежее значение.
    setQuantity((current) => current + 1);
  }

  // Добавляет выбранное количество товара в корзину.
  function handleAddToCart() {
    // В корзину передается id товара и выбранное количество.
    addToCart(product.id, quantity);
  }

  return (
    <section className="product-details-page" aria-labelledby="product-title">
      <PageHeader title="Карточка товара" subtitle={product.article} backTo="/catalog" />

      <div className="details-layout">
        <div className="details-gallery">
          <img src={product.image} alt={product.name} />
          <div className="details-delivery">
            <span>Доставка</span>
            <strong>{product.delivery}</strong>
          </div>
        </div>

        <div className="details-info">
          <span className="product-badge">{product.badge}</span>
          <h1 id="product-title">{product.name}</h1>

          <div className="rating-line">
            <Star size={18} fill="currentColor" />
            <strong>{product.rating}</strong>
            <span>{product.reviews} отзывов</span>
          </div>

          <p>{product.description}</p>

          <div className="details-price-row">
            <strong>{formatPrice(product.price)}</strong>
            <span>{formatPrice(product.oldPrice)}</span>
          </div>

          <div className="details-actions">
            <div className="details-quantity" aria-label="Количество товара">
              <button type="button" onClick={decreaseDetailsQuantity} aria-label="Уменьшить">
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={increaseDetailsQuantity} aria-label="Увеличить">
                <Plus size={16} />
              </button>
            </div>

            <button className="primary-button" type="button" onClick={handleAddToCart}>
              <ShoppingCart size={19} />
              В корзину
            </button>

            <button
              className={`secondary-icon-button ${favorite ? 'is-active' : ''}`}
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            >
              <Heart size={20} fill={favorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="details-columns">
            <div>
              <h2>Характеристики</h2>
              <dl className="spec-list">
                {/* Object.entries превращает объект характеристик в массив пар [название, значение]. */}
                {Object.entries(product.specs).map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2>Совместимость</h2>
              <ul className="compatibility-list">
                {/* Список совместимых машин выводится из массива compatibility через map. */}
                {product.compatibility.map((car) => (
                  <li key={car}>{car}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
