import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Рисует заголовок внутренней страницы и кнопку возврата.
export default function PageHeader({ title, subtitle, backTo }) {
  const navigate = useNavigate();

  // Возвращает пользователя на заданный маршрут или на предыдущую страницу.
  function handleBack() {
    if (backTo) {
      navigate(backTo);
      return;
    }

    navigate(-1);
  }

  return (
    <header className="page-header">
      <button className="icon-button" type="button" onClick={handleBack} aria-label="Назад">
        <ArrowLeft size={22} />
      </button>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}
