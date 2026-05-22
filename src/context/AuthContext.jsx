import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const USER_KEY = 'oner-autoparts-user';
const REGISTERED_USER_KEY = 'oner-autoparts-registered-user';

// Безопасно читает JSON из localStorage, чтобы приложение не падало из-за битых данных.
function readStorage(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

// Возвращает сохраненную активную сессию пользователя.
function readStoredUser() {
  return readStorage(USER_KEY, null);
}

// Собирает объект пользователя в одном формате для логина и регистрации.
function createUserProfile({ email, fullName = 'Студент React', phone = '+7 999 000-00-00' }) {
  const cleanName = fullName.trim() || email.split('@')[0] || 'Студент React';

  return {
    email,
    fullName: cleanName,
    name: cleanName.split(' ')[0],
    phone,
    city: 'Москва',
    loggedAt: new Date().toISOString(),
  };
}

// Хранит состояние авторизации и функции входа, регистрации и выхода.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  // Авторизует пользователя и сохраняет сессию в localStorage.
  const login = useCallback((email, password) => {
    const registeredUser = readStorage(REGISTERED_USER_KEY, null);
    const isRegisteredLogin = registeredUser?.email === email && registeredUser?.password === password;

    const nextUser = isRegisteredLogin
      ? createUserProfile(registeredUser)
      : createUserProfile({ email, fullName: 'Мансур Мугинов' });

    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  }, []);

  // Регистрирует демо-пользователя и сразу открывает ему сессию.
  const register = useCallback((form) => {
    const nextRegisteredUser = {
      email: form.email,
      password: form.password,
      fullName: form.fullName,
      phone: form.phone,
    };
    const nextUser = createUserProfile(nextRegisteredUser);

    localStorage.setItem(REGISTERED_USER_KEY, JSON.stringify(nextRegisteredUser));
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  }, []);

  // Удаляет активную сессию, но не стирает зарегистрированный аккаунт.
  const logout = useCallback(() => {
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Дает компонентам доступ к данным авторизации и защищает от использования вне провайдера.
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
