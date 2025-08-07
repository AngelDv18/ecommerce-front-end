import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

export default function PublicRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [redirectPath, setRedirectPath] = useState(null);

  useEffect(() => {
    let isMounted = true;

    axios
      .get(`${import.meta.env.VITE_API_URL}/user/profile`, {
        withCredentials: true,
      })
      .then((res) => {
        if (!isMounted) return;
        setRedirectPath(res.data.role === 'admin' ? '/admin/users' : '/profile');
      })
      .catch(() => {
        if (isMounted) setChecking(false); // No autenticado
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (redirectPath) return <Navigate to={redirectPath} replace />;
  if (checking) return <div className="text-center mt-10">Cargando...</div>;
  return children;
}
