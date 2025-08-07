// components/AdminRoute.jsx
import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

useEffect(() => {
  axios
    .get(`${import.meta.env.VITE_API_URL}/user/profile`, {
      withCredentials: true,
    })
    .then((res) => {
      if (res.data.role === 'admin') {
        setIsAdmin(true);
      }
      setLoading(false);
    })
    .catch(() => {
      setLoading(false);
    });
}, []);

  if (loading) return <div className="text-center mt-10">Cargando...</div>;
  if (!isAdmin) return <Navigate to="/" />;
  return children;
}
