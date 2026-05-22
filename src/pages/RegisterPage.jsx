import { UserPlus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Показывает форму регистрации и создает пользователя в localStorage.
export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: 'Мансур Мугинов',
    email: 'student@mail.com',
    phone: '+7 999 123-45-67',
    password: '123456',
  });
  const [error, setError] = useState('');

  const isValid = useMemo(
    () =>
      form.fullName.trim().length >= 2 &&
      form.email.includes('@') &&
      form.phone.trim().length >= 6 &&
      form.password.trim().length >= 4,
    [form.email, form.fullName, form.password, form.phone],
  );

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  // Обновляет конкретное поле регистрационной формы.
  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Проверяет данные, создает аккаунт и переводит пользователя в профиль.
  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      setError('Заполни имя, телефон, e-mail и пароль минимум из 4 символов.');
      return;
    }

    register(form);
    navigate('/profile', { replace: true });
  }

  return (
    <section className="auth-page">
      <div className="auth-visual">
        <span className="eyebrow">Регистрация</span>
        <h1>Создай аккаунт для заказов и персонального подбора</h1>
        <p>Имя, телефон и e-mail появятся в профиле сразу после регистрации.</p>
      </div>

      <div className="auth-card">
        <div className="auth-header">
          <UserPlus size={26} />
          <div>
            <h2>Новый аккаунт</h2>
            <p>Для связи и доставки заказа</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            <span>ФИО</span>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={updateField}
              placeholder="Иван Иванов"
              autoComplete="name"
            />
          </label>

          <label>
            <span>E-mail</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="example@mail.com"
              autoComplete="email"
            />
          </label>

          <label>
            <span>Телефон</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={updateField}
              placeholder="+7 999 000-00-00"
              autoComplete="tel"
            />
          </label>

          <label>
            <span>Пароль</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={updateField}
              placeholder="Минимум 4 символа"
              autoComplete="new-password"
            />
          </label>

          {error && <div className="form-error">{error}</div>}

          <button className="primary-button wide-button" type="submit">
            Зарегистрироваться
          </button>
        </form>

        <p className="auth-switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </div>
    </section>
  );
}
