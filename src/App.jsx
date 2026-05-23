import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import AppHeader from './components/AppHeader.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import ProductDetailsPage from './pages/ProductDetailsPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Проверяет, авторизован ли пользователь перед входом в личные разделы.
function ProtectedRoute() {
  // Берем текущего пользователя из общего контекста авторизации.
  const { user } = useAuth();
  // Запоминаем текущий адрес, чтобы после входа можно было вернуться обратно.
  const location = useLocation();

  // Если пользователя нет, закрываем личный раздел и переводим на страницу входа.
  if (!user) {
    // replace убирает закрытую страницу из истории браузера, чтобы кнопка "назад" не возвращала туда снова.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  //

  // Если пользователь есть, Outlet показывает вложенную защищенную страницу.
  return <Outlet />;
}

// Собирает общий каркас сайта: шапку, рабочую область и подвал.
function SiteLayout() {
  return (
    // site-shell держит общую сетку сайта: шапка, основная часть, подвал.
    <div className="site-shell">
      {/* Шапка остается общей для всех страниц приложения. */}
      <AppHeader />
      {/* В этот блок React Router подставляет текущую страницу через Outlet. */}
      <div className="site-content">
        <Outlet />
      </div>
      <footer className="site-footer">
        <span>ONER.RU autoparts</span>
        <span>Учебное React-приложение по макету Figma</span>
      </footer>
    </div>
  );
}

// Главный компонент приложения задает все страницы и правила доступа.
export default function App() {
  return (
    <main className="app">
      {/* Routes выбирает, какую страницу показать по текущему URL. */}
      <Routes>
        {/* SiteLayout оборачивает все страницы общей шапкой и подвалом. */}
        <Route element={<SiteLayout />}>
          {/* Открытые страницы доступны без авторизации. */}
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/product/:productId" element={<ProductDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Все маршруты внутри ProtectedRoute требуют входа в аккаунт. */}
          <Route element={<ProtectedRoute />}>
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/orders" element={<OrdersPage />} />
          </Route>

          {/* Звездочка ловит любой неизвестный адрес и показывает страницу 404. */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </main>
  );
}
