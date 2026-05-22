import { CalendarDays, PackageCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { products } from '../data/products.js';
import { formatPrice } from '../utils/currency.js';

// Показывает историю заказов пользователя.
export default function OrdersPage() {
  const { orders } = useShop();

  // Находит товар из заказа по сохраненному productId.
  function findOrderProduct(productId) {
    return products.find((product) => product.id === productId);
  }

  return (
    <section className="orders-page">
      <PageHeader
        title="История заказов"
        subtitle="Заказы, созданные через корзину"
        backTo="/profile"
      />

      <div className="orders-list">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <div className="order-card-header">
              <div>
                <span>Заказ</span>
                <h2>{order.id}</h2>
              </div>
              <strong>{order.status}</strong>
            </div>

            <div className="order-meta">
              <span>
                <CalendarDays size={16} />
                {order.date}
              </span>
              <span>
                <PackageCheck size={16} />
                {order.address}
              </span>
            </div>

            <div className="order-items">
              {order.items.map((item) => {
                const product = findOrderProduct(item.productId);

                if (!product) {
                  return null;
                }

                return (
                  <div key={item.productId}>
                    <img src={product.image} alt={product.name} />
                    <span>{product.name}</span>
                    <strong>x{item.quantity}</strong>
                  </div>
                );
              })}
            </div>

            <div className="order-total">
              <span>Сумма</span>
              <strong>{formatPrice(order.total)}</strong>
            </div>
          </article>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="empty-state">
          <h2>Заказов пока нет</h2>
          <p>Оформи корзину, и заказ появится здесь.</p>
        </div>
      )}
    </section>
  );
}
