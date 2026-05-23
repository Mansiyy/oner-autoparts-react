import { EyeOff, Mail, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Показывает форму входа и сохраняет авторизацию через localStorage.
export default function LoginPage() {
  // user показывает, вошел ли пользователь, login выполняет вход.
  const { user, login } = useAuth();
  // navigate нужен для программного перехода после входа.
  const navigate = useNavigate();
  // location хранит страницу, с которой пользователя отправили на вход.
  const location = useLocation();
  // form хранит значения полей формы входа.
  const [form, setForm] = useState({
    email: 'student@mail.com',
    password: '123456',
    remember: true,
  });
  // error хранит текст ошибки валидации.
  const [error, setError] = useState('');

  // Если пользователь пришел с защищенной страницы, после входа возвращаем его туда.
  const from = location.state?.from?.pathname || '/profile';

  // isValid пересчитывается только при изменении email или password.
  const isValid = useMemo(
    // Проверка простая: email должен содержать @, пароль минимум 4 символа.
    () => form.email.includes('@') && form.password.trim().length >= 4,
    [form.email, form.password],
  );

  // Если пользователь уже вошел, страницу входа показывать не нужно.
  if (user) {
    return <Navigate to="/profile" replace />;
  }

  // Обновляет любое поле формы входа, включая чекбокс.
  function updateField(event) {
    // Из input забираем имя поля, тип, checked и value.
    const { name, type, checked, value } = event.target;
    // Для checkbox сохраняем checked, для обычных input — value.
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  // Проверяет форму, выполняет вход и возвращает пользователя на нужную страницу.
  function handleSubmit(event) {
    // Не даем браузеру перезагрузить страницу при submit.
    event.preventDefault();

    // Если форма не прошла проверку, показываем ошибку и не выполняем вход.
    if (!isValid) {
      setError('Введи e-mail и пароль минимум из 4 символов.');
      return;
    }

    // Передаем email и password в AuthContext.
    login(form.email, form.password);
    // После входа возвращаем пользователя на защищенную страницу или в профиль.
    navigate(from, { replace: true });
  }

  // Быстро авторизует пользователя для демонстрации проекта.
  function loginAsDemo() {
    // Используются стандартные демо-данные.
    login('student@mail.com', '123456');
    // После демо-входа открывается профиль.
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
