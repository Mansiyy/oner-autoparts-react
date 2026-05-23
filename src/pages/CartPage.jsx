import { Search, TicketPercent } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

// Показывает корзину, поиск по товарам корзины и расчет скидки.
export default function CartPage() {
  // navigate нужен для перехода на страницу оформления заказа.
  const navigate = useNavigate();
  // cartItems и cartTotal приходят из общего состояния магазина.
  const { cartItems, cartTotal } = useShop();
  // query хранит текст поиска внутри корзины.
  const [query, setQuery] = useState('');
  // voucher хранит промокод, который вводит пользователь.
  const [voucher, setVoucher] = useState('');
  // deliveryMode хранит выбранный способ получения.
  const [deliveryMode, setDeliveryMode] = useState('pickup');

  // filteredCart пересчитывается только при изменении корзины или строки поиска.
  const filteredCart = useMemo(() => {
    // Нормализуем строку поиска для сравнения.
    const normalized = query.trim().toLowerCase();
    // Оставляем только товары, в названии которых есть введенная фраза.
    return cartItems.filter((item) => item.name.toLowerCase().includes(normalized));
  }, [cartItems, query]);

  // Если введен STUDENT10, скидка равна 10% от суммы товаров.
  const discount = voucher.trim().toUpperCase() === 'STUDENT10' ? Math.round(cartTotal * 0.1) : 0;
  // Курьерская доставка стоит 490 рублей, но только если в корзине есть товары.
  const deliveryPrice = deliveryMode === 'courier' && cartItems.length > 0 ? 490 : 0;
  // Итог не должен быть отрицательным, поэтому используется Math.max.
  const totalWithDiscount = Math.max(cartTotal - discount + deliveryPrice, 0);

  // Переводит пользователя к оформлению, если корзина не пустая.
  function goToCheckout() {
    // Пустую корзину оформлять нельзя.
    if (cartItems.length > 0) {
      // React Router меняет страницу без полной перезагрузки сайта.
      navigate('/checkout');
    }
  }

  return (
    <section className="cart-page" aria-labelledby="cart-title">
      <PageHeader
        title="Корзина"
        subtitle="Проверь товары, количество и способ получения"
        backTo="/catalog"
      />

      <div className="cart-layout">
        <div className="cart-content">
          <label className="search-form cart-search">
            <Search size={20} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Найти товар в корзине"
              aria-label="Поиск по корзине"
            />
          </label>

          <div className="cart-list">
            {/* filteredCart строится через filter, а здесь через map превращается в строки корзины. */}
            {filteredCart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {filteredCart.length === 0 && (
            <div className="empty-state">
              <h2>Корзина пустая</h2>
              <p>Добавь товары из каталога или измени поисковую фразу.</p>
              <Link to="/catalog" className="primary-button">
                В каталог
              </Link>
            </div>
          )}
        </div>

        <aside className="summary-card" aria-label="Итого по корзине">
          <h2>Ваш заказ</h2>

          <div className="delivery-switch">
            <button
              type="button"
              // Активный способ доставки подсвечивается через класс is-active.
              className={deliveryMode === 'pickup' ? 'is-active' : ''}
              // При клике меняется состояние deliveryMode.
              onClick={() => setDeliveryMode('pickup')}
            >
              Самовывоз
            </button>
            <button
              type="button"
              className={deliveryMode === 'courier' ? 'is-active' : ''}
              onClick={() => setDeliveryMode('courier')}
            >
              Курьер
            </button>
          </div>

          <label className="voucher-row">
            <TicketPercent size={20} />
            <input
              value={voucher}
              // Каждый ввод символа обновляет voucher и сразу пересчитывает скидку.
              onChange={(event) => setVoucher(event.target.value)}
              placeholder="Промокод"
              aria-label="Промокод"
            />
          </label>

          <div className="summary-lines">
            <div>
              <span>Товары</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>
            <div>
              <span>Доставка</span>
              <strong>{deliveryPrice ? formatPrice(deliveryPrice) : 'Бесплатно'}</strong>
            </div>
            <div>
              <span>Скидка</span>
              <strong>-{formatPrice(discount)}</strong>
            </div>
          </div>

          {discount > 0 && <p className="discount-note">Промокод STUDENT10 применен.</p>}

          <div className="summary-total">
            <span>Итого</span>
            <strong>{formatPrice(totalWithDiscount)}</strong>
          </div>

          <button
            className="primary-button wide-button"
            type="button"
            onClick={goToCheckout}
            disabled={cartItems.length === 0}
          >
            Оформить заказ
          </button>
        </aside>
      </div>
    </section>
  );
}
