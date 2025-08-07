import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import MainLayout from '../layout/MainLayout';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const userData = res.data;
        if (userData.role === 'admin') {
          navigate('/admin');
        } else {
          setUser(userData);
        }
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/');
      }
    };

    fetchUser();
  }, [navigate]);

  if (!user) return <div className="text-center mt-10 text-lg">Cargando...</div>;

  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Bienvenido, {user.name}</h1>
        <p className="text-gray-700">Correo: {user.email}</p>
        <p className="text-gray-700 mb-6">Rol: {user.role}</p>
        <button
          onClick={() => {
            localStorage.removeItem('token');
            navigate('/');
          }}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Cerrar sesión
        </button>
      </div>
    </MainLayout>
  );
}
