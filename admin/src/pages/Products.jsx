import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X, Save, Search, Image as ImageIcon, Layout, Clock, MapPin, Maximize } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({
        name: '',
        category: '',
        status: 'Devam Ediyor',
        location: '',
        area: '',
        image: '',
        desc: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // API URL
    const API_URL = 'http://localhost:3000/products';

    // Fetch Projects
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get(API_URL);
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching projects:', error);
            setLoading(false);
        }
    };

    // Handle Delete
    const handleDelete = async (id) => {
        if (window.confirm('Bu projeyi silmek istediğinize emin misiniz?')) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                setProducts(products.filter(p => p.id !== id));
            } catch (error) {
                console.error('Error deleting project:', error);
            }
        }
    };

    // Handle Edit Click
    const handleEditClick = (product) => {
        setCurrentProduct(product);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    // Handle Add Click
    const handleAddClick = () => {
        setCurrentProduct({
            name: '',
            category: '',
            status: 'Devam Ediyor',
            location: '',
            area: '',
            image: '',
            desc: ''
        });
        setIsEditing(false);
        setIsModalOpen(true);
    };

    // Handle Form Submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put(`${API_URL}/${currentProduct.id}`, currentProduct);
                setProducts(products.map(p => (p.id === currentProduct.id ? currentProduct : p)));
                alert('Proje başarıyla güncellendi.');
            } else {
                // Ensure a unique ID is generated for the new project
                const newId = Math.random().toString(36).substr(2, 9);
                const projectWithId = { ...currentProduct, id: newId };
                const response = await axios.post(API_URL, projectWithId);
                setProducts([...products, response.data]);
                alert('Yeni proje başarıyla eklendi.');
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Proje kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.');
        }
    };

    // Filter Projects
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.location?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Tamamlandı':
                return 'bg-green-100 text-green-700 border border-green-200';
            case 'Devam Ediyor':
                return 'bg-blue-100 text-blue-700 border border-blue-200';
            case 'Yapım Aşamasında':
                return 'bg-amber-100 text-amber-700 border border-amber-200';
            case 'Proje Aşamasında':
                return 'bg-purple-100 text-purple-700 border border-purple-200';
            default:
                return 'bg-gray-100 text-gray-700 border border-gray-200';
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Emlak & Proje Yönetimi</h1>
                    <p className="text-gray-500">Daire, Villa ve Bina projelerini buradan tüm detaylarıyla yönetin.</p>
                </div>
                <button
                    onClick={handleAddClick}
                    className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-8 rounded-xl flex items-center shadow-xl transition-all transform hover:scale-105 active:scale-95"
                >
                    <Plus className="mr-2 h-5 w-5" />
                    Yeni Proje Ekle
                </button>
            </div>

            {/* Search Bar */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-8 flex items-center focus-within:ring-2 focus-within:ring-accent/20 transition-all">
                <Search className="text-gray-400 mr-4" size={24} />
                <input
                    type="text"
                    placeholder="Proje adı, lokasyon veya konut tipi ara..."
                    className="w-full outline-none text-gray-700 placeholder-gray-400 font-medium text-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Project Grid */}
            {loading ? (
                <div className="p-20 text-center text-gray-400 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                    <div className="animate-spin h-10 w-10 border-4 border-accent border-t-transparent rounded-full mx-auto mb-6"></div>
                    Veriler yükleniyor, lütfen bekleyin...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col">
                            <div className="aspect-[16/10] relative overflow-hidden bg-gray-50">
                                {product.image ? (
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-200">
                                        <ImageIcon size={64} strokeWidth={1} />
                                    </div>
                                )}
                                <div className="absolute top-6 left-6 z-10">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${getStatusBadge(product.status)}`}>
                                        {product.status}
                                    </span>
                                </div>
                                <div className="absolute bottom-6 left-6 z-10">
                                    <span className="bg-primary/90 backdrop-blur-md text-white px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                                        {product.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="mb-6">
                                    <h3 className="text-2xl font-black text-gray-900 mb-2 truncate group-hover:text-primary transition-colors">{product.name}</h3>
                                    <div className="flex items-center text-gray-400 text-sm font-medium">
                                        <MapPin size={14} className="mr-1.5 text-accent" />
                                        {product.location || 'Konum Belirtilmedi'}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-gray-50 p-4 rounded-2xl flex items-center space-x-3">
                                        <Maximize size={18} className="text-gray-400" />
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Alan</p>
                                            <p className="text-sm font-bold text-gray-800">{product.area || '-'}</p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-2xl flex items-center space-x-3">
                                        <Clock size={18} className="text-gray-400" />
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Durum</p>
                                            <p className="text-sm font-bold text-gray-800">{product.status?.split(' ')[0]}</p>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-500 text-sm font-light leading-relaxed mb-8 line-clamp-3 h-15">{product.desc}</p>

                                <div className="mt-auto flex justify-end space-x-3 pt-6 border-t border-gray-50">
                                    <button
                                        onClick={() => handleEditClick(product)}
                                        className="w-12 h-12 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"
                                        title="Düzenle"
                                    >
                                        <Edit className="h-5 w-5" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="w-12 h-12 flex items-center justify-center text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                                        title="Sil"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredProducts.length === 0 && (
                        <div className="col-span-full p-32 text-center bg-gray-50 rounded-[3rem] border-4 border-dashed border-gray-100">
                            <Layout className="mx-auto h-20 w-20 text-gray-200 mb-8" />
                            <h3 className="text-2xl font-black text-gray-800 mb-2">Proje Bulunamadı</h3>
                            <p className="text-gray-400 max-w-sm mx-auto">Arama kriterlerinize uyan bir konut veya bina projesi kaydı bulunmuyor.</p>
                        </div>
                    )}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-primary/60 flex items-center justify-center p-4 z-50 backdrop-blur-xl">
                    <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-4xl overflow-hidden motion-safe:animate-in fade-in zoom-in duration-300">
                        <div className="bg-white p-8 border-b border-gray-50 flex justify-between items-center px-12">
                            <div>
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                                    {isEditing ? 'Projeyi Güncelle' : 'Yeni Gayrimenkul Projesi'}
                                </h2>
                                <p className="text-xs text-accent font-black uppercase tracking-[0.3em] mt-2">MİMARİ & TEKNİK DETAYLAR</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-300 hover:text-red-500 p-3 hover:bg-red-50 rounded-full transition-all">
                                <X className="h-8 w-8" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            <div className="space-y-8">
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Proje İsmi</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Örn: Moderna Prime Rezidans"
                                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all font-bold text-gray-800"
                                        value={currentProduct.name}
                                        onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Konut Tipi</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Örn: Apartman"
                                            className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all font-bold text-gray-800"
                                            value={currentProduct.category}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Durum</label>
                                        <select
                                            className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all font-bold text-gray-800 cursor-pointer"
                                            value={currentProduct.status}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, status: e.target.value })}
                                        >
                                            <option value="Proje Aşamasında">Proje Aşamasında</option>
                                            <option value="Yapım Aşamasında">Yapım Aşamasında</option>
                                            <option value="Devam Ediyor">Devam Ediyor</option>
                                            <option value="Tamamlandı">Tamamlandı</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Lokasyon</label>
                                        <input
                                            type="text"
                                            placeholder="Örn: Beşiktaş, İstanbul"
                                            className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all font-bold text-gray-800"
                                            value={currentProduct.location}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, location: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Yüzölçümü (m²)</label>
                                        <input
                                            type="text"
                                            placeholder="Örn: 150 - 300 m²"
                                            className="w-full px-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all font-bold text-gray-800"
                                            value={currentProduct.area}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, area: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Görsel (Görsel Adresi)</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="https://images.unsplash.com/..."
                                            className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all pl-14 font-medium text-blue-600"
                                            value={currentProduct.image}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, image: e.target.value })}
                                        />
                                        <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Proje Tanıtım Metni</label>
                                    <textarea
                                        rows="6"
                                        required
                                        placeholder="Projenin mimari dili, sunduğu imkanlar ve teknik özellikleri..."
                                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none transition-all resize-none font-medium leading-relaxed"
                                        value={currentProduct.desc}
                                        onChange={(e) => setCurrentProduct({ ...currentProduct, desc: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>

                            <div className="col-span-full pt-8 flex justify-end space-x-6 border-t border-gray-50">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-10 py-4 text-xs font-black text-gray-400 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all uppercase tracking-[0.2em]"
                                >
                                    Vazgeç
                                </button>
                                <button
                                    type="submit"
                                    className="px-14 py-4 bg-primary text-white rounded-2xl hover:shadow-2xl hover:shadow-primary/30 transition-all flex items-center shadow-xl shadow-primary/10 text-xs font-black uppercase tracking-[0.2em]"
                                >
                                    <Save className="h-5 w-5 mr-3" />
                                    PROJEYİ KAYDET
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
