import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Configurations() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    image_url: null,
    video_dinamico: null,
    video_ejecutable: null,
    previewImage: '',
    previewVideoDinamico: '',
    previewVideoEjecutable: ''
  });
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    image_url: null,
    video_dinamico: null,
    video_ejecutable: null,
    previewImage: '',
    previewVideoDinamico: '',
    previewVideoEjecutable: ''
  });

  const fetchProducts = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product) => {
    setEditing(product.id);
    setForm({
      ...product,
      image_url: null,
      video_dinamico: null,
      video_ejecutable: null,
      previewImage: product.image_url || '',
      previewVideoDinamico: product.video_dinamico || '',
      previewVideoEjecutable: product.video_ejecutable || ''
    });
  };

  const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`);
      fetchProducts();
    }
  };

  const handleChange = (e, isNew = false) => {
    const { name, value, files } = e.target;
    const data = files ? files[0] : value;

    if (isNew) {
      const updated = { ...newProduct, [name]: data };
      if (files && name === 'image_url') updated.previewImage = URL.createObjectURL(data);
      if (files && name === 'video_dinamico') updated.previewVideoDinamico = URL.createObjectURL(data);
      if (files && name === 'video_ejecutable') updated.previewVideoEjecutable = URL.createObjectURL(data);
      setNewProduct(updated);
    } else {
      const updated = { ...form, [name]: data };
      if (files && name === 'image_url') updated.previewImage = URL.createObjectURL(data);
      if (files && name === 'video_dinamico') updated.previewVideoDinamico = URL.createObjectURL(data);
      if (files && name === 'video_ejecutable') updated.previewVideoEjecutable = URL.createObjectURL(data);
      setForm(updated);
    }
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    for (let key in form) {
      if (["previewImage", "previewVideoDinamico", "previewVideoEjecutable"].includes(key)) continue;
      if (form[key]) formData.append(key, form[key]);
    }
    await axios.put(`${import.meta.env.VITE_API_URL}/products/${editing}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    setEditing(null);
    fetchProducts();
  };

  const handleCreate = async () => {
    const formData = new FormData();
    for (let key in newProduct) {
      if (["previewImage", "previewVideoDinamico", "previewVideoEjecutable"].includes(key)) continue;
      if (newProduct[key]) formData.append(key, newProduct[key]);
    }
    await axios.post(`${import.meta.env.VITE_API_URL}/products`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    setNewProduct({ name: '', description: '', price: '', stock: '', image_url: null, video_dinamico: null, video_ejecutable: null, previewImage: '', previewVideoDinamico: '', previewVideoEjecutable: '' });
    fetchProducts();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 md:ml-60 lg:ml-64">
      {/* Contenedor principal con márgenes correctos */}
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 pt-16 md:pt-0">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-2">
              Gestión de Productos
            </h1>
            <p className="text-slate-600">Administra tu catálogo de productos de manera eficiente</p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Products List */}
            <div className="xl:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
                  <h2 className="text-xl font-semibold text-white">Lista de Productos</h2>
                </div>
                
                <div className="p-6">
                  {products.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-6-3-6 3m12 0v5" />
                        </svg>
                      </div>
                      <p className="text-slate-500">No hay productos disponibles</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto">
                      {products.map((product) => (
                        <div key={product.id} className="bg-slate-50 rounded-xl p-4 hover:shadow-md transition-all duration-200">
                          {editing === product.id ? (
                            <div className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
                                  <input 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                                    name="name" 
                                    value={form.name} 
                                    onChange={handleChange} 
                                    placeholder="Nombre del producto" 
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Precio</label>
                                  <input 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                                    name="price" 
                                    type="number" 
                                    value={form.price} 
                                    onChange={handleChange} 
                                    placeholder="0.00" 
                                  />
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Descripción</label>
                                  <textarea 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none" 
                                    name="description" 
                                    value={form.description} 
                                    onChange={handleChange} 
                                    placeholder="Descripción del producto" 
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Stock</label>
                                  <input 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                                    name="stock" 
                                    type="number" 
                                    value={form.stock} 
                                    onChange={handleChange} 
                                    placeholder="0" 
                                  />
                                </div>
                              </div>

                              {/* Media Upload Section */}
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Imagen</label>
                                  <input 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" 
                                    type="file" 
                                    name="image_url" 
                                    onChange={handleChange} 
                                    accept="image/*"
                                  />
                                  {form.previewImage && (
                                    <img src={form.previewImage} alt="Preview" className="w-full h-24 object-cover mt-2 rounded-lg" />
                                  )}
                                </div>
                                
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Video Dinámico</label>
                                  <input 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" 
                                    type="file" 
                                    name="video_dinamico" 
                                    onChange={handleChange} 
                                    accept="video/*"
                                  />
                                  {form.previewVideoDinamico && (
                                    <video src={form.previewVideoDinamico} className="w-full h-24 object-cover mt-2 rounded-lg" controls />
                                  )}
                                </div>
                                
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-2">Video Ejecutable</label>
                                  <input 
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" 
                                    type="file" 
                                    name="video_ejecutable" 
                                    onChange={handleChange} 
                                    accept="video/*"
                                  />
                                  {form.previewVideoEjecutable && (
                                    <video src={form.previewVideoEjecutable} className="w-full h-24 object-cover mt-2 rounded-lg" controls />
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-3 pt-4">
                                <button 
                                  onClick={handleUpdate} 
                                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                                >
                                  💾 Guardar
                                </button>
                                <button 
                                  onClick={() => setEditing(null)} 
                                  className="bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                                >
                                  ❌ Cancelar
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col lg:flex-row gap-4">
                              <div className="flex-1">
                                <div className="flex items-start justify-between mb-3">
                                  <div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-1">{product.name}</h3>
                                    <p className="text-slate-600 text-sm mb-2">{product.description}</p>
                                    <div className="flex items-center gap-4 text-sm">
                                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                                        💲{product.price}
                                      </span>
                                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                                        📦 Stock: {product.stock}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex gap-2">
                                    <button 
                                      onClick={() => handleEdit(product)} 
                                      className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg text-sm"
                                    >
                                      ✏️ Editar
                                    </button>
                                    <button 
                                      onClick={() => handleDelete(product.id)} 
                                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg text-sm"
                                    >
                                      🗑️ Eliminar
                                    </button>
                                  </div>
                                </div>
                                
                                {/* Media Preview */}
                                <div className="flex gap-3 mt-4">
                                  {product.image_url && (
                                    <img src={product.image_url} alt={product.name} className="w-20 h-20 object-cover rounded-lg shadow-md" />
                                  )}
                                  {product.video_dinamico && (
                                    <video src={product.video_dinamico} className="w-20 h-20 object-cover rounded-lg shadow-md" controls />
                                  )}
                                  {product.video_ejecutable && (
                                    <video src={product.video_ejecutable} className="w-20 h-20 object-cover rounded-lg shadow-md" controls />
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Add New Product Form */}
            <div className="xl:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden sticky top-8">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
                  <h3 className="text-xl font-semibold text-white">➕ Nuevo Producto</h3>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
                      <input 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
                        name="name" 
                        value={newProduct.name} 
                        onChange={(e) => handleChange(e, true)} 
                        placeholder="Nombre del producto" 
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Descripción</label>
                      <textarea 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-20 resize-none" 
                        name="description" 
                        value={newProduct.description} 
                        onChange={(e) => handleChange(e, true)} 
                        placeholder="Descripción del producto" 
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Precio</label>
                        <input 
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
                          name="price" 
                          type="number" 
                          value={newProduct.price} 
                          onChange={(e) => handleChange(e, true)} 
                          placeholder="0.00" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Stock</label>
                        <input 
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
                          name="stock" 
                          type="number" 
                          value={newProduct.stock} 
                          onChange={(e) => handleChange(e, true)} 
                          placeholder="0" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">📷 Imagen</label>
                      <input 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm" 
                        type="file" 
                        name="image_url" 
                        onChange={(e) => handleChange(e, true)} 
                        accept="image/*"
                      />
                      {newProduct.previewImage && (
                        <img src={newProduct.previewImage} alt="Preview" className="w-full h-32 object-cover mt-2 rounded-lg" />
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">🎬 Video Dinámico</label>
                      <input 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm" 
                        type="file" 
                        name="video_dinamico" 
                        onChange={(e) => handleChange(e, true)} 
                        accept="video/*"
                      />
                      {newProduct.previewVideoDinamico && (
                        <video src={newProduct.previewVideoDinamico} className="w-full h-32 object-cover mt-2 rounded-lg" controls />
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">▶️ Video Ejecutable</label>
                      <input 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm" 
                        type="file" 
                        name="video_ejecutable" 
                        onChange={(e) => handleChange(e, true)} 
                        accept="video/*"
                      />
                      {newProduct.previewVideoEjecutable && (
                        <video src={newProduct.previewVideoEjecutable} className="w-full h-32 object-cover mt-2 rounded-lg" controls />
                      )}
                    </div>

                    <button 
                      onClick={handleCreate} 
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl mt-6"
                    >
                      ✨ Crear Producto
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}