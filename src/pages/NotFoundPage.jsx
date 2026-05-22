import { Link } from 'react-router-dom';

// Показывает страницу 404 для неизвестных маршрутов.
export default function NotFoundPage() {
  return (
    <section className="narrow-page not-found-page">
      <div className="empty-state">
        <h1>Страница не найдена</h1>
        <p>Такого раздела в магазине автозапчастей нет.</p>
        <Link className="primary-button" to="/catalog">
          Вернуться в каталог
        </Link>
      </div>
    </section>
  );
}
