import AdminSidebar from '../components/AdminSidebar';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Outlet, useNavigate } from 'react-router-dom';

export default function AdminLayout() {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/user/profile`, { withCredentials: true })
      .then((res) => {
        if (res.data.role === 'admin') {
          setAdmin(res.data);
        } else {
          navigate('/profile'); // usuario normal → al dashboard
        }
      })
      .catch(() => {
        navigate('/'); // no logueado
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !admin) return <div className="p-4">Cargando admin...</div>;

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet context={{ admin }} />
      </main>
    </div>
  );
}
