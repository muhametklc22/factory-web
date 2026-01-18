import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Save, GripVertical, Image as ImageIcon, Link as LinkIcon, Info } from 'lucide-react';

const Content = () => {
    const [activeTab, setActiveTab] = useState('menu');
    const [loading, setLoading] = useState(true);

    // Data States
    const [menu, setMenu] = useState([]);
    const [hero, setHero] = useState([]);
    const [stats, setStats] = useState([]);
    const [about, setAbout] = useState({});
    const [process, setProcess] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [cta, setCta] = useState({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [menuRes, heroRes, statsRes, aboutRes, processRes, testimonialsRes, ctaRes] = await Promise.all([
                axios.get('http://localhost:3000/menu'),
                axios.get('http://localhost:3000/hero'),
                axios.get('http://localhost:3000/stats'),
                axios.get('http://localhost:3000/aboutSection'),
                axios.get('http://localhost:3000/process'),
                axios.get('http://localhost:3000/testimonials'),
                axios.get('http://localhost:3000/cta')
            ]);
            setMenu(menuRes.data.sort((a, b) => a.order - b.order));
            setHero(heroRes.data);
            setStats(statsRes.data);
            setAbout(aboutRes.data);
            setProcess(processRes.data.sort((a, b) => a.order - b.order));
            setTestimonials(testimonialsRes.data.sort((a, b) => a.order - b.order));
            setCta(ctaRes.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    // --- GENERIC HANDLERS ---
    const handleArrayChange = (stateSetter, id, field, value) => {
        stateSetter(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const handleObjectChange = (stateSetter, field, value) => {
        stateSetter(prev => ({ ...prev, [field]: value }));
    };

    const handleDelete = async (endpoint, id, stateSetter) => {
        if (!window.confirm('Bu öğeyi silmek istediğinize emin misiniz?')) return;
        try {
            await axios.delete(`http://localhost:3000/${endpoint}/${id}`);
            stateSetter(prev => prev.filter(item => item.id !== id));
        } catch (e) { console.error(e); alert('Silme başarısız'); }
    };

    const handleSaveArray = async (endpoint, data, msg) => {
        try {
            for (const item of data) {
                if (item.id) {
                    await axios.put(`http://localhost:3000/${endpoint}/${item.id}`, item);
                } else {
                    await axios.post(`http://localhost:3000/${endpoint}`, item);
                }
            }
            alert(msg);
            fetchData(); // Refresh to get IDs
        } catch (e) { console.error(e); alert('Kaydetme başarısız'); }
    };

    const handleSaveObject = async (endpoint, data, msg) => {
        try {
            await axios.put(`http://localhost:3000/${endpoint}`, data); // db.json object endpoints
            alert(msg);
        } catch (e) { console.error(e); alert('Kaydetme başarısız'); }
    };

    // --- SPECIFIC ADD HANDLERS ---
    const addMenuItem = () => setMenu([...menu, { id: Date.now(), title: 'Yeni Link', link: '/', order: menu.length + 1, isActive: true }]);
    const addStatItem = () => setStats([...stats, { id: Date.now(), number: "0", label: "Yeni İstatistik", icon: "Award", isVisible: true }]);
    const addProcessItem = () => setProcess([...process, { id: Date.now(), title: "Yeni Adım", description: "Açıklama...", icon: "Settings", order: process.length + 1 }]);
    const addTestimonial = () => setTestimonials([...testimonials, { id: Date.now(), name: "İsim Soyisim", role: "Ünvan", company: "Firma", text: "Yorum...", order: testimonials.length + 1 }]);

    if (loading) return <div className="p-10 text-center">Yükleniyor...</div>;

    const tabs = [
        { id: 'menu', label: 'Menü' },
        { id: 'hero', label: 'Hero' },
        { id: 'about', label: 'Hakkımızda' },
        { id: 'stats', label: 'İstatistikler' },
        { id: 'process', label: 'Süreçler' },
        { id: 'testimonials', label: 'Referanslar' },
        { id: 'cta', label: 'CTA' },
    ];

    return (
        <div className="p-6 max-w-6xl mx-auto pb-20">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">İçerik Yönetimi</h1>

            <div className="flex flex-wrap gap-2 border-b mb-8 overflow-x-auto">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-3 px-6 font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* MENU */}
            {activeTab === 'menu' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Navbar Menü</h2>
                        <button onClick={addMenuItem} className="btn-primary-outline btn-sm"><Plus size={16} className="mr-2" /> Yeni Ekle</button>
                    </div>
                    <div className="space-y-3">
                        {menu.map(item => (
                            <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg group">
                                <GripVertical className="text-gray-400 cursor-move" size={20} />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                                    <input type="text" value={item.title} onChange={(e) => handleArrayChange(setMenu, item.id, 'title', e.target.value)} className="input-field" placeholder="Başlık" />
                                    <input type="text" value={item.link} onChange={(e) => handleArrayChange(setMenu, item.id, 'link', e.target.value)} className="input-field" placeholder="Link" />
                                    <div className="flex items-center gap-2">
                                        <input type="number" value={item.order} onChange={(e) => handleArrayChange(setMenu, item.id, 'order', parseInt(e.target.value))} className="input-field w-20" placeholder="Sıra" />
                                        <label className="flex items-center space-x-2 text-sm"><input type="checkbox" checked={item.isActive} onChange={(e) => handleArrayChange(setMenu, item.id, 'isActive', e.target.checked)} /><span>Aktif</span></label>
                                    </div>
                                </div>
                                <button onClick={() => handleDelete('menu', item.id, setMenu)} className="text-gray-400 hover:text-red-500"><Trash2 size={20} /></button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 text-right"><button onClick={() => handleSaveArray('menu', menu, 'Menü Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            {/* HERO */}
            {activeTab === 'hero' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h2 className="text-xl font-bold mb-6">Hero / Slider Alanı</h2>
                    {hero.map(item => (
                        <div key={item.id} className="space-y-4 mb-8 pb-8 border-b last:border-0 layer-transition">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div><label className="label">Başlık (HTML destekler)</label><input type="text" value={item.title} onChange={(e) => handleArrayChange(setHero, item.id, 'title', e.target.value)} className="input-field" /></div>
                                <div><label className="label">Etiket / Tag</label><input type="text" value={item.tag} onChange={(e) => handleArrayChange(setHero, item.id, 'tag', e.target.value)} className="input-field" /></div>
                                <div className="md:col-span-2"><label className="label">Açıklama</label><textarea value={item.description} onChange={(e) => handleArrayChange(setHero, item.id, 'description', e.target.value)} className="input-field" rows="3" /></div>
                                <div className="md:col-span-2"><label className="label">Görsel URL</label><input type="text" value={item.image} onChange={(e) => handleArrayChange(setHero, item.id, 'image', e.target.value)} className="input-field" /></div>
                                <div><label className="label">Buton Metni</label><input type="text" value={item.buttonText} onChange={(e) => handleArrayChange(setHero, item.id, 'buttonText', e.target.value)} className="input-field" /></div>
                                <div><label className="label">Buton Linki</label><input type="text" value={item.buttonLink} onChange={(e) => handleArrayChange(setHero, item.id, 'buttonLink', e.target.value)} className="input-field" /></div>
                            </div>
                        </div>
                    ))}
                    <div className="text-right"><button onClick={() => handleSaveArray('hero', hero, 'Hero Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            {/* ABOUT */}
            {activeTab === 'about' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h2 className="text-xl font-bold mb-6">Hakkımızda Alanı</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label className="label">Üst Başlık (Badge)</label><input type="text" value={about.badge || ''} onChange={(e) => handleObjectChange(setAbout, 'badge', e.target.value)} className="input-field" /></div>
                        <div><label className="label">Ana Başlık</label><input type="text" value={about.title || ''} onChange={(e) => handleObjectChange(setAbout, 'title', e.target.value)} className="input-field" /></div>
                        <div className="md:col-span-2"><label className="label">Açıklama</label><textarea value={about.description || ''} onChange={(e) => handleObjectChange(setAbout, 'description', e.target.value)} className="input-field" rows="4" /></div>
                        <div className="md:col-span-2"><label className="label">Görsel URL</label><input type="text" value={about.image || ''} onChange={(e) => handleObjectChange(setAbout, 'image', e.target.value)} className="input-field" /></div>
                        <div><label className="label">Kart Başlığı (Resim Üzeri)</label><input type="text" value={about.cardTitle || ''} onChange={(e) => handleObjectChange(setAbout, 'cardTitle', e.target.value)} className="input-field" /></div>
                        <div><label className="label">Kart Alt Başlığı</label><input type="text" value={about.cardSubtitle || ''} onChange={(e) => handleObjectChange(setAbout, 'cardSubtitle', e.target.value)} className="input-field" /></div>
                    </div>
                    <div className="mt-6 text-right"><button onClick={() => handleSaveObject('aboutSection', about, 'Hakkımızda Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            {/* STATS */}
            {activeTab === 'stats' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-bold">İstatistikler</h2>
                            <span className="text-xs text-gray-400 flex items-center bg-gray-100 px-2 py-1 rounded"><Info size={12} className="mr-1" /> İcon İsimleri: Award, Users, Globe, Zap, Settings, CheckCircle, Truck</span>
                        </div>
                        <button onClick={addStatItem} className="btn-primary-outline btn-sm"><Plus size={16} className="mr-2" /> Ekle</button>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {stats.map(item => (
                            <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
                                    <input type="text" value={item.number} onChange={(e) => handleArrayChange(setStats, item.id, 'number', e.target.value)} className="input-field" placeholder="Sayı (10K+)" />
                                    <input type="text" value={item.label} onChange={(e) => handleArrayChange(setStats, item.id, 'label', e.target.value)} className="input-field" placeholder="Etiket" />
                                    <input type="text" value={item.icon} onChange={(e) => handleArrayChange(setStats, item.id, 'icon', e.target.value)} className="input-field" placeholder="Icon (Github Svg Name)" />
                                    <label className="flex items-center space-x-2"><input type="checkbox" checked={item.isVisible} onChange={(e) => handleArrayChange(setStats, item.id, 'isVisible', e.target.checked)} /> <span>Görünür</span></label>
                                </div>
                                <button onClick={() => handleDelete('stats', item.id, setStats)} className="text-gray-400 hover:text-red-500"><Trash2 size={20} /></button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 text-right"><button onClick={() => handleSaveArray('stats', stats, 'İstatistikler Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            {/* PROCESS */}
            {activeTab === 'process' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Süreç Adımları</h2>
                        <button onClick={addProcessItem} className="btn-primary-outline btn-sm"><Plus size={16} className="mr-2" /> Adım Ekle</button>
                    </div>
                    <div className="space-y-4">
                        {process.map(item => (
                            <div key={item.id} className="flex space-x-4 p-4 bg-gray-50 rounded-lg">
                                <GripVertical className="text-gray-400 mt-2" size={20} />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                                    <div><label className="label">Başlık</label><input type="text" value={item.title} onChange={(e) => handleArrayChange(setProcess, item.id, 'title', e.target.value)} className="input-field" /></div>
                                    <div><label className="label">İkon</label><input type="text" value={item.icon} onChange={(e) => handleArrayChange(setProcess, item.id, 'icon', e.target.value)} className="input-field" /></div>
                                    <div className="md:col-span-2"><label className="label">Açıklama</label><textarea value={item.description} onChange={(e) => handleArrayChange(setProcess, item.id, 'description', e.target.value)} className="input-field" rows="2" /></div>
                                </div>
                                <button onClick={() => handleDelete('process', item.id, setProcess)} className="text-gray-400 hover:text-red-500 mt-2"><Trash2 size={20} /></button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 text-right"><button onClick={() => handleSaveArray('process', process, 'Süreçler Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            {/* TESTIMONIALS */}
            {activeTab === 'testimonials' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Referanslar / Yorumlar</h2>
                        <button onClick={addTestimonial} className="btn-primary-outline btn-sm"><Plus size={16} className="mr-2" /> Yorum Ekle</button>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {testimonials.map(item => (
                            <div key={item.id} className="p-4 bg-gray-50 rounded-lg border relative">
                                <button onClick={() => handleDelete('testimonials', item.id, setTestimonials)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <div className="flex-1"><label className="label">İsim</label><input type="text" value={item.name} onChange={(e) => handleArrayChange(setTestimonials, item.id, 'name', e.target.value)} className="input-field" /></div>
                                        <div className="flex-1"><label className="label">Ünvan</label><input type="text" value={item.role} onChange={(e) => handleArrayChange(setTestimonials, item.id, 'role', e.target.value)} className="input-field" /></div>
                                    </div>
                                    <div><label className="label">Firma</label><input type="text" value={item.company} onChange={(e) => handleArrayChange(setTestimonials, item.id, 'company', e.target.value)} className="input-field" /></div>
                                    <div><label className="label">Yorum</label><textarea value={item.text} onChange={(e) => handleArrayChange(setTestimonials, item.id, 'text', e.target.value)} className="input-field" rows="3" /></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 text-right"><button onClick={() => handleSaveArray('testimonials', testimonials, 'Referanslar Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            {/* CTA */}
            {activeTab === 'cta' && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h2 className="text-xl font-bold mb-6">Call to Action (CTA) Alanı</h2>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className="label">Başlık</label><input type="text" value={cta.title || ''} onChange={(e) => handleObjectChange(setCta, 'title', e.target.value)} className="input-field" /></div>
                            <div><label className="label">Vurgulu Kısım (Renkli)</label><input type="text" value={cta.highlight || ''} onChange={(e) => handleObjectChange(setCta, 'highlight', e.target.value)} className="input-field" /></div>
                        </div>
                        <div><label className="label">Alt Açıklama</label><textarea value={cta.subtitle || ''} onChange={(e) => handleObjectChange(setCta, 'subtitle', e.target.value)} className="input-field" rows="2" /></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className="label">Buton Metni</label><input type="text" value={cta.buttonText || ''} onChange={(e) => handleObjectChange(setCta, 'buttonText', e.target.value)} className="input-field" /></div>
                            <div><label className="label">Buton Linki</label><input type="text" value={cta.buttonLink || ''} onChange={(e) => handleObjectChange(setCta, 'buttonLink', e.target.value)} className="input-field" /></div>
                        </div>
                        <div className="pt-4 border-t">
                            <label className="flex items-center space-x-2"><input type="checkbox" checked={cta.isVisible !== false} onChange={(e) => handleObjectChange(setCta, 'isVisible', e.target.checked)} /> <span className="font-bold text-gray-700">Bu alanı göster</span></label>
                        </div>
                    </div>
                    <div className="mt-6 text-right"><button onClick={() => handleSaveObject('cta', cta, 'CTA Ayarları Kaydedildi!')} className="bg-primary text-white py-2 px-6 rounded-lg">Kaydet</button></div>
                </div>
            )}

            <style>{`
                .label { display: block; font-size: 0.875rem; font-weight: 600; color: #374151; margin-bottom: 0.25rem; }
                .input-field { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid #e5e7eb; border-radius: 0.375rem; outline: none; transition: box-shadow 0.2s; }
                .input-field:focus { box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2); border-color: #D4AF37; }
                .btn-primary-outline { padding: 0.5rem 1rem; border: 1px solid #D4AF37; color: #D4AF37; border-radius: 0.5rem; font-weight: 500; display: flex; align-items: center; transition: all 0.2s; }
                .btn-primary-outline:hover { background: #fffdf5; }
                .btn-sm { font-size: 0.875rem; padding: 0.25rem 0.75rem; }
            `}</style>
        </div>
    );
};

export default Content;
