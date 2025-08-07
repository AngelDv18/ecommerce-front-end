import Sidebar from '../components/Sidebar';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Outlet, useNavigate } from 'react-router-dom';

export default function MainLayout() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/user/profile`, { withCredentials: true })
      .then((res) => setUser(res.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !user) return <div className="p-4">Cargando usuario...</div>;

  return (
    <div className="flex min-h-screen">
      <Sidebar role={user.role} />
      <main className="flex-1 p-6 md:ml-64 bg-white">
        <Outlet context={{ user }} />
      </main>
    </div>
  );
}
