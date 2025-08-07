import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bannerVideo, setBannerVideo] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
        setProducts(res.data);
        
        // Buscar el primer producto que tenga video para usar como banner
        const productWithVideo = res.data.find(product => product.video_ejecutable);
        if (productWithVideo) {
          setBannerVideo(productWithVideo.video_ejecutable);
        }
      } catch (err) {
        console.error('Error al obtener productos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner profesional */}
      <div className="relative bg-white shadow-sm">
        {/* Video banner */}
        {bannerVideo && (
          <div className="w-full">
            <video 
              controls 
              className="w-full h-[60vh] object-cover"
              poster="https://via.placeholder.com/1920x1080/f8f9fa/6c757d?text=Cargando+Video"
            >
              <source src={bannerVideo} type="video/mp4" />
              Tu navegador no soporta el video.
            </video>
          </div>
        )}
        
        {/* Contenido del header debajo del video */}
        <div className="px-6 py-12 text-center bg-white">
          <h1 className="text-5xl font-light text-gray-900 mb-4">
            Nuestros Productos
          </h1>
          <div className="w-24 h-0.5 bg-gray-900 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Descubre nuestra colección cuidadosamente seleccionada de productos premium
          </p>
        </div>
      </div>

      {/* Lista de productos */}
      <div className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
              {/* Contenedor de imagen responsive */}
              <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                <img
                  src={product.image_url || 'https://via.placeholder.com/400x300/f8f9fa/6c757d?text=Producto'}
                  alt={product.name}
                  className="w-full h-65 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-light text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-light text-gray-900">
                    ${parseFloat(product.price).toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Stock: {product.stock}
                  </span>
                </div>
                
                <button className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium">
                  Agregar al carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// src/components/Products.jsx
// Componente profesional de productos con diseño minimalista y moderno.
// 
// CARACTERÍSTICAS MEJORADAS:
// - Video banner full-width en la parte superior
// - Título y descripción debajo del video con diseño limpio
// - Paleta de colores profesional (blancos, grises, negro)
// - Animaciones sutiles y efectos hover
// - Tipografía moderna con font-light
// - Cards de productos con diseño elegante
// - Loading spinner mejorado
// - Espaciado y proporciones optimizadas
// - Responsive design mejorado
// 
// El diseño sigue principios de diseño moderno:
// - Mucho espacio en blanco
// - Tipografía limpia y legible
// - Colores neutros y profesionales
// - Animaciones sutiles que mejoran la experiencia
// - Jerarquía visual clara