import { CheckCircle2, CreditCard, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/currency.js';

// Показывает оформление заказа с формой адреса и способом оплаты.
export default function CheckoutPage() {
  // navigate используется после успешного заказа для перехода в историю.
  const navigate = useNavigate();
  // user нужен, чтобы автоматически показать имя и телефон покупателя.
  const { user } = useAuth();
  // cartItems, cartTotal и placeOrder приходят из ShopContext.
  const { cartItems, cartTotal, placeOrder } = useShop();
  // form хранит поля оформления заказа.
  const [form, setForm] = useState({
    address: 'Москва, ул. Тверская, 12',
    comment: '',
    paymentMethod: 'Карта при получении',
  });
  // message хранит сообщение об успешном заказе или ошибке.
  const [message, setMessage] = useState('');

  // Обновляет поля формы оформления заказа.
  function updateField(event) {
    // name показывает, какое поле изменилось, value — новое значение.
    const { name, value } = event.target;
    // Сохраняем старые поля и меняем только поле с подходящим name.
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Создает заказ, очищает корзину и отправляет пользователя в историю заказов.
  function handleOrder(event) {
    // Останавливаем стандартную отправку формы, чтобы React сам обработал заказ.
    event.preventDefault();

    // Передаем в placeOrder данные, которые должны попасть в историю.
    const createdOrder = placeOrder({
      address: form.address,
      paymentMethod: form.paymentMethod,
    });

    // Если корзина пустая, placeOrder вернет null.
    if (!createdOrder) {
      setMessage('Корзина пустая.');
      return;
    }

    // Показываем номер созданного заказа.
    setMessage(`Заказ ${createdOrder.id} создан.`);
    // Небольшая задержка дает пользователю увидеть сообщение перед переходом.
    window.setTimeout(() => navigate('/orders'), 700);
  }

  return (
    <section className="checkout-page" aria-labelledby="checkout-title">
      <PageHeader
        title="Оформление заказа"
        subtitle="Проверь контакты, адрес и оплату"
        backTo="/cart"
      />

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleOrder}>
          <div className="checkout-group">
            <div className="checkout-group-title">
              <MapPin size={20} />
              <h2 id="checkout-title">Получатель</h2>
            </div>
            <label>
              <span>Имя</span>
              <input value={user?.fullName || ''} readOnly />
            </label>
            <label>
              <span>Телефон</span>
              <input value={user?.phone || '+7 999 000-00-00'} readOnly />
            </label>
            <label>
              <span>Адрес доставки</span>
              <input
                name="address"
                value={form.address}
                onChange={updateField}
                placeholder="Город, улица, дом"
              />
            </label>
            <label>
              <span>Комментарий</span>
              <textarea
                name="comment"
                value={form.comment}
                onChange={updateField}
                placeholder="Например: позвонить за 30 минут"
              />
            </label>
          </div>

          <div className="checkout-group">
            <div className="checkout-group-title">
              <CreditCard size={20} />
              <h2>Оплата</h2>
            </div>
            <label>
              <span>Способ оплаты</span>
              <select name="paymentMethod" value={form.paymentMethod} onChange={updateField}>
                <option>Карта при получении</option>
                <option>Наличными курьеру</option>
                <option>Онлайн картой</option>
              </select>
            </label>
          </div>

          {message && (
            <div className="success-message">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          <button className="primary-button wide-button" type="submit" disabled={cartItems.length === 0}>
            Подтвердить заказ
          </button>
        </form>

        <aside className="summary-card">
          <h2>Состав заказа</h2>
          <div className="mini-cart-list">
            {/* Товары заказа показываются тем же компонентом CartItem, но в компактном режиме. */}
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} compact />
            ))}
          </div>
          {cartItems.length === 0 && (
            <div className="empty-state is-small">
              <h2>Нет товаров</h2>
              <p>Вернись в каталог и добавь позиции.</p>
            </div>
          )}
          <div className="summary-total">
            <span>Итого</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
