import { EyeOff, Mail, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Показывает форму входа и сохраняет авторизацию через localStorage.
export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    email: 'student@mail.com',
    password: '123456',
    remember: true,
  });
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/profile';

  const isValid = useMemo(
    () => form.email.includes('@') && form.password.trim().length >= 4,
    [form.email, form.password],
  );

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  // Обновляет любое поле формы входа, включая чекбокс.
  function updateField(event) {
    const { name, type, checked, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  // Проверяет форму, выполняет вход и возвращает пользователя на нужную страницу.
  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      setError('Введи e-mail и пароль минимум из 4 символов.');
      return;
    }

    login(form.email, form.password);
    navigate(from, { replace: true });
  }

  // Быстро авторизует пользователя для демонстрации проекта.
  function loginAsDemo() {
    login('student@mail.com', '123456');
    navigate('/profile', { replace: true });
  }

  return (
    <section className="auth-page">
      <div className="auth-visual">
        <span className="eyebrow">Личный кабинет</span>
        <h1>Войди, чтобы видеть корзину, профиль и историю заказов</h1>
        <p>Сохраним адрес доставки, избранные товары и последние покупки в одном месте.</p>
      </div>

      <div className="auth-card">
        <div className="auth-header">
          <ShieldCheck size={26} />
          <div>
            <h2>Вход</h2>
            <p>Демо: student@mail.com / 123456</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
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
            <span>Пароль</span>
            <div className="password-field">
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="Пароль"
                autoComplete="current-password"
              />
              <EyeOff size={19} />
            </div>
          </label>

          <label className="remember-row">
            <input type="checkbox" name="remember" checked={form.remember} onChange={updateField} />
            <span>Запомнить меня</span>
          </label>

          {error && <div className="form-error">{error}</div>}

          <button className="primary-button wide-button" type="submit">
            Войти
          </button>
        </form>

        <button className="secondary-button wide-button" type="button" onClick={loginAsDemo}>
          <Mail size={18} />
          Войти как демо-пользователь
        </button>

        <p className="auth-switch">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </div>
    </section>
  );
}
