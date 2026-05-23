import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ShopProvider } from './context/ShopContext.jsx';
import App from './App.jsx';
import './styles.css';

// React находит div с id="root" в index.html и вставляет туда все приложение.
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode включает дополнительные проверки в режиме разработки.
  <React.StrictMode>
    {/* BrowserRouter включает маршрутизацию: страницы меняются по URL без полной перезагрузки. */}
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      {/* AuthProvider хранит данные входа, регистрации и выхода пользователя. */}
      <AuthProvider>
        {/* ShopProvider хранит товары, корзину, избранное, поиск и заказы. */}
        <ShopProvider>
          {/* App содержит маршруты и общий каркас страниц. */}
          <App />
        </ShopProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
