// components/PrivateRoute.jsx
import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function PrivateRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

useEffect(() => {
  axios
    .get(`${import.meta.env.VITE_API_URL}/user/profile`, {
      withCredentials: true,
    })
    .then(() => {
      setAllowed(true);
      setLoading(false);
    })
    .catch(() => {
      setAllowed(false);
      setLoading(false);
    });
}, []);


  if (loading) return <div className="text-center mt-10">Cargando...</div>;
  if (!allowed) return <Navigate to="/" />;
  return children;
}
