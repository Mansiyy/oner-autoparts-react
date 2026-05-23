import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const USER_KEY = 'oner-autoparts-user';
const REGISTERED_USER_KEY = 'oner-autoparts-registered-user';

// Безопасно читает JSON из localStorage, чтобы приложение не падало из-за битых данных.
function readStorage(key, fallback = null) {
  try {
    // По ключу достаем строку из хранилища браузера.
    const value = localStorage.getItem(key);
    // Если строка есть, превращаем JSON обратно в объект; если нет, возвращаем запасное значение.
    return value ? JSON.parse(value) : fallback;
  } catch {
    // Если JSON оказался поврежденным, приложение продолжает работать с fallback.
    return fallback;
  }
}

// Возвращает сохраненную активную сессию пользователя.
function readStoredUser() {
  // Активная сессия хранится отдельно от зарегистрированного аккаунта.
  return readStorage(USER_KEY, null);
}

// Собирает объект пользователя в одном формате для логина и регистрации.
function createUserProfile({ email, fullName = 'Студент React', phone = '+7 999 000-00-00' }) {
  // trim убирает лишние пробелы; если имя пустое, берем часть email до @.
  const cleanName = fullName.trim() || email.split('@')[0] || 'Студент React';

  // Возвращаем объект, который потом используется в профиле и шапке сайта.
  return {
    // Email нужен для отображения в профиле и проверки зарегистрированного входа.
    email,
    // Полное имя показывается на странице профиля.
    fullName: cleanName,
    // Короткое имя показывается в кнопке пользователя в шапке.
    name: cleanName.split(' ')[0],
    // Телефон нужен для оформления заказа.
    phone,
    // Город задан как демо-данные личного кабинета.
    city: 'Москва',
    // Дата входа показывает, когда пользователь авторизовался.
    loggedAt: new Date().toISOString(),
  };
}

// Хранит состояние авторизации и функции входа, регистрации и выхода.
export function AuthProvider({ children }) {
  // При первом запуске React пытается взять пользователя из localStorage.
  const [user, setUser] = useState(readStoredUser);

  // Авторизует пользователя и сохраняет сессию в localStorage.
  const login = useCallback((email, password) => {
    // Читаем аккаунт, который мог быть создан на странице регистрации.
    const registeredUser = readStorage(REGISTERED_USER_KEY, null);
    // Проверяем, совпадают ли введенные email и пароль с зарегистрированными данными.
    const isRegisteredLogin = registeredUser?.email === email && registeredUser?.password === password;

    // Если пользователь зарегистрирован, берем его имя и телефон; иначе создаем демо-профиль.
    const nextUser = isRegisteredLogin
      ? createUserProfile(registeredUser)
      : createUserProfile({ email, fullName: 'Мансур Мугинов' });

    // Сохраняем активную сессию в браузере, чтобы вход не сбрасывался после перезагрузки.
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    // Обновляем состояние React, чтобы интерфейс сразу понял, что пользователь вошел.
    setUser(nextUser);
    // Возвращаем созданного пользователя на случай, если компоненту нужен результат входа.
    return nextUser;
  }, []);

  // Регистрирует демо-пользователя и сразу открывает ему сессию.
  const register = useCallback((form) => {
    // Собираем данные регистрации из формы в один объект.
    const nextRegisteredUser = {
      email: form.email,
      password: form.password,
      fullName: form.fullName,
      phone: form.phone,
    };
    // Создаем профиль в том же формате, который использует обычный login.
    const nextUser = createUserProfile(nextRegisteredUser);

    // Сохраняем аккаунт, чтобы потом можно было войти с этими данными.
    localStorage.setItem(REGISTERED_USER_KEY, JSON.stringify(nextRegisteredUser));
    // Сразу сохраняем активную сессию, чтобы после регистрации открыть профиль без повторного входа.
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    // Обновляем user в React-состоянии.
    setUser(nextUser);
    // Возвращаем профиль зарегистрированного пользователя.
    return nextUser;
  }, []);

  // Удаляет активную сессию, но не стирает зарегистрированный аккаунт.
  const logout = useCallback(() => {
    // Удаляем только текущий вход, поэтому зарегистрированные данные остаются.
    localStorage.removeItem(USER_KEY);
    // В React-состоянии пользователя больше нет, защищенные страницы закроются.
    setUser(null);
  }, []);

  // value — объект, который будет доступен всем компонентам через useAuth().
  const value = useMemo(
    () => ({
      // Текущий пользователь или null.
      user,
      // Удобный boolean-флаг для проверки входа.
      isAuthenticated: Boolean(user),
      // Функции передаются наружу, чтобы страницы могли входить, регистрироваться и выходить.
      login,
      register,
      logout,
    }),
    // Объект value пересоздается только когда изменилось что-то из списка зависимостей.
    [login, logout, register, user],
  );

  // Provider раздает value всем дочерним компонентам приложения.
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Дает компонентам доступ к данным авторизации и защищает от использования вне провайдера.
export function useAuth() {
  // Забираем данные из AuthContext.
  const context = useContext(AuthContext);

  // Если хук вызвали вне AuthProvider, сразу показываем понятную ошибку.
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  // Возвращаем user, login, register, logout и isAuthenticated.
  return context;
}
