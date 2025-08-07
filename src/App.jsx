// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import DashboardPage from './pages/Dashboard';
import AdminPage from './pages/Admin';
import AdminLayout from './layout/AdminLayout';

import PublicRoute from './components/PublicRoute';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

import ConfigurationPage from './pages/Configuration';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import MainLayout from './layout/MainLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
         {/* Rutas protegidas con layout */}
        <Route element={<MainLayout/>}>
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          {/* Más rutas protegidas si quieres */}
        </Route>
         {/* Admin con layout */}
       <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminLayout />
    </AdminRoute>
  }
>
  <Route index element={<Navigate to="users" />} />
  <Route path="users" element={<AdminPage />} />
 <Route path="config" element={<ConfigurationPage />} />
</Route>


      </Routes>
    </BrowserRouter>
  );
}

export default App;
