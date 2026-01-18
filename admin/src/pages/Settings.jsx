import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, Globe, Search, Phone, Share2, Loader, Palette, Image as ImageIcon } from 'lucide-react';

const Settings = () => {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('general');

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await axios.get('http://localhost:3000/settings');
            setSettings(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching settings:", err);
            setLoading(false);
        }
    };

    const handleChange = (section, key, value) => {
        setSettings(prev => {
            // Handle nested objects like branding.primary
            if (section) {
                return {
                    ...prev,
                    [section]: {
                        ...prev[section],
                        [key]: value
                    }
                };
            }
            // Handle top-level keys
            return {
                ...prev,
                [key]: value
            };
        });
    };

    const handleSave = async (e) => {
        if (e) e.preventDefault();
        setSaving(true);
        try {
            await axios.put('http://localhost:3000/settings', settings);
            alert('Ayarlar başarıyla kaydedildi!');
        } catch (err) {
            console.error("Error saving settings:", err);
            alert('Bir hata oluştu.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-10 text-center"><Loader className="animate-spin mx-auto h-8 w-8 text-primary" /></div>;

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Kurumsal Ayarlar</h1>
                    <p className="text-gray-500">Sitenin marka kimliğini ve temel ayarlarını buradan yönetin.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-8 rounded-xl flex items-center shadow-xl transition-all disabled:opacity-50 transform hover:scale-105 active:scale-95"
                >
                    {saving ? <Loader className="animate-spin mr-2 h-5 w-5" /> : <Save className="mr-2 h-5 w-5" />}
                    Ayarları Kaydet
                </button>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 mb-8 w-fit overflow-x-auto">
                {[
                    { id: 'general', label: 'Genel', icon: Globe },
                    { id: 'design', label: 'Tasarım & Marka', icon: Palette },
                    { id: 'seo', label: 'Search & SEO', icon: Search },
                    { id: 'contact', label: 'İletişim', icon: Phone },
                    { id: 'social', label: 'Sosyal Ağlar', icon: Share2 },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id
                            ? 'bg-primary text-white shadow-lg'
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                            }`}
                    >
                        <tab.icon className="w-4 h-4 mr-2.5" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Forms */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-10">
                {/* DESIGN TAB */}
                {activeTab === 'design' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-accent rounded-full mr-3"></span>
                                Kurumsal Renk Paleti
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Ana Renk (Primary)</label>
                                    <div className="flex items-center space-x-4">
                                        <input
                                            type="color"
                                            value={settings.branding?.primary || '#111827'}
                                            onChange={(e) => handleChange('branding', 'primary', e.target.value)}
                                            className="w-16 h-16 rounded-xl cursor-pointer border-4 border-white shadow-sm"
                                        />
                                        <input
                                            type="text"
                                            value={settings.branding?.primary || '#111827'}
                                            onChange={(e) => handleChange('branding', 'primary', e.target.value)}
                                            className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>
                                    <p className="mt-3 text-[10px] text-gray-400 font-medium italic">Navbar, Footer ve arka planlar için kullanılır.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Vurgu Rengi (Accent)</label>
                                    <div className="flex items-center space-x-4">
                                        <input
                                            type="color"
                                            value={settings.branding?.accent || '#c2a16d'}
                                            onChange={(e) => handleChange('branding', 'accent', e.target.value)}
                                            className="w-16 h-16 rounded-xl cursor-pointer border-4 border-white shadow-sm"
                                        />
                                        <input
                                            type="text"
                                            value={settings.branding?.accent || '#c2a16d'}
                                            onChange={(e) => handleChange('branding', 'accent', e.target.value)}
                                            className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>
                                    <p className="mt-3 text-[10px] text-gray-400 font-medium italic">Butonlar, ikonlar ve önemli vurgular için kullanılır.</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center pt-4">
                                <span className="w-1.5 h-6 bg-accent rounded-full mr-3"></span>
                                Logo & Görsel Kimlik
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest">Logo (Açık Tema)</label>
                                    <div className="flex gap-4 items-center">
                                        <div className="relative flex-1">
                                            <input
                                                type="text"
                                                value={settings.branding?.logoLight}
                                                onChange={(e) => handleChange('branding', 'logoLight', e.target.value)}
                                                className="w-full px-5 py-3 pl-12 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                                placeholder="/logo-light.png"
                                            />
                                            <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        </div>

                                        {/* Upload Trigger */}
                                        <div className="relative">
                                            <input
                                                type="file"
                                                onChange={async (e) => {
                                                    const file = e.target.files[0];
                                                    if (!file) return;
                                                    const formData = new FormData();
                                                    formData.append('image', file);
                                                    try {
                                                        const res = await axios.post('http://localhost/api/upload.php', formData);
                                                        if (res.data.success) handleChange('branding', 'logoLight', res.data.url);
                                                    } catch (e) { alert('Hata oluştu'); }
                                                }}
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                                accept="image/*"
                                            />
                                            <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-accent/10 transition-all">
                                                <Plus size={20} className="text-gray-400" />
                                            </button>
                                        </div>

                                        {settings.branding?.logoLight && (
                                            <div className="w-12 h-12 bg-gray-100 rounded-xl border border-gray-200 overflow-hidden flex items-center justify-center p-1">
                                                <img src={settings.branding.logoLight} alt="Preview" className="max-w-full max-h-full object-contain" onError={(e) => e.target.src = 'https://placehold.co/100x100?text=Error'} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest">Logo (Koyu Tema)</label>
                                    <div className="flex gap-4 items-center">
                                        <div className="relative flex-1">
                                            <input
                                                type="text"
                                                value={settings.branding?.logoDark}
                                                onChange={(e) => handleChange('branding', 'logoDark', e.target.value)}
                                                className="w-full px-5 py-3 pl-12 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                                placeholder="/logo-dark.png"
                                            />
                                            <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        </div>

                                        {/* Upload Trigger */}
                                        <div className="relative">
                                            <input
                                                type="file"
                                                onChange={async (e) => {
                                                    const file = e.target.files[0];
                                                    if (!file) return;
                                                    const formData = new FormData();
                                                    formData.append('image', file);
                                                    try {
                                                        const res = await axios.post('http://localhost/api/upload.php', formData);
                                                        if (res.data.success) handleChange('branding', 'logoDark', res.data.url);
                                                    } catch (e) { alert('Hata oluştu'); }
                                                }}
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                                accept="image/*"
                                            />
                                            <button className="p-3 bg-gray-50 border border-gray-100 rounded-xl hover:bg-accent/10 transition-all">
                                                <Plus size={20} className="text-gray-400" />
                                            </button>
                                        </div>

                                        {settings.branding?.logoDark && (
                                            <div className="w-12 h-12 bg-primary rounded-xl border border-gray-700 overflow-hidden flex items-center justify-center p-1">
                                                <img src={settings.branding.logoDark} alt="Preview" className="max-w-full max-h-full object-contain" onError={(e) => e.target.src = 'https://placehold.co/100x100?text=Error'} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* XAMPP / Local Path Guide */}
                            <div className="mt-8 p-6 bg-blue-50/50 rounded-3xl border border-blue-100/50">
                                <div className="flex gap-4">
                                    <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
                                        <Globe className="text-blue-500" size={20} />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-sm font-black text-blue-900 uppercase tracking-widest">XAMPP / Yerel Dosya Kullanımı</h4>
                                        <p className="text-xs text-blue-800/70 leading-relaxed">
                                            Logonuzu değiştirmek için görselinizi projenin <code className="bg-white px-1.5 py-0.5 rounded border">public</code> klasörüne atıp sadece dosya adını (örn: <code className="bg-white px-1.5 py-0.5 rounded border">/yeni-logo.png</code>) yazabilir veya XAMPP üzerindeki bir adresi (<code className="bg-white px-1.5 py-0.5 rounded border">http://localhost/images/logo.png</code>) kullanabilirsiniz.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {/* GENERAL TAB */}
                {activeTab === 'general' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-accent rounded-full mr-3"></span>
                                Site Kimliği
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Slogan / Tagline</label>
                                    <input
                                        type="text"
                                        value={settings.slogan}
                                        onChange={(e) => handleChange(null, 'slogan', e.target.value)}
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Telif Hakkı (Copyright)</label>
                                    <input
                                        type="text"
                                        value={settings.copyrightText}
                                        onChange={(e) => handleChange(null, 'copyrightText', e.target.value)}
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                    />
                                </div>
                            </div>
                        </section>

                        <section className="p-8 bg-orange-50/50 border border-orange-100 rounded-3xl">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="font-bold text-orange-900">Bakım Modu</h3>
                                    <p className="text-sm text-orange-800/60">Aktif edildiğinde ziyaretçiler 'Bakımdayız' mesajını görür.</p>
                                </div>
                                <button
                                    onClick={() => handleChange(null, 'maintenanceMode', !settings.maintenanceMode)}
                                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-all duration-300 focus:outline-none ${settings.maintenanceMode ? 'bg-orange-500' : 'bg-gray-300'}`}
                                >
                                    <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-all duration-300 ${settings.maintenanceMode ? 'translate-x-7' : 'translate-x-1'}`} />
                                </button>
                            </div>
                        </section>
                    </div>
                )}

                {/* SEO TAB */}
                {activeTab === 'seo' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold border-b pb-4 mb-6">SEO Ayarları</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Varsayılan Meta Başlık (Title)</label>
                                <input
                                    type="text"
                                    value={settings.seo.metaTitle}
                                    onChange={(e) => handleChange('seo', 'metaTitle', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Açıklama (Description)</label>
                                <textarea
                                    rows="3"
                                    value={settings.seo.metaDescription}
                                    onChange={(e) => handleChange('seo', 'metaDescription', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Anahtar Kelimeler (Keywords)</label>
                                <input
                                    type="text"
                                    value={settings.seo.metaKeywords}
                                    onChange={(e) => handleChange('seo', 'metaKeywords', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="virgül ile ayırın"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Google Analytics ID</label>
                                <input
                                    type="text"
                                    value={settings.seo.analyticsId}
                                    onChange={(e) => handleChange('seo', 'analyticsId', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="G-XXXXXXXXXX"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* CONTACT TAB */}
                {activeTab === 'contact' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold border-b pb-4 mb-6">İletişim Bilgileri</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Adres</label>
                                <textarea
                                    rows="3"
                                    value={settings.contact.address}
                                    onChange={(e) => handleChange('contact', 'address', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Google Maps Embed URL</label>
                                <textarea
                                    rows="3"
                                    value={settings.contact.mapUrl}
                                    onChange={(e) => handleChange('contact', 'mapUrl', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none text-xs font-mono"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                                <input
                                    type="text"
                                    value={settings.contact.phone}
                                    onChange={(e) => handleChange('contact', 'phone', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Genel E-Posta</label>
                                <input
                                    type="email"
                                    value={settings.contact.email}
                                    onChange={(e) => handleChange('contact', 'email', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Satış E-Posta</label>
                                <input
                                    type="email"
                                    value={settings.contact.salesEmail}
                                    onChange={(e) => handleChange('contact', 'salesEmail', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* SOCIAL TAB */}
                {activeTab === 'social' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold border-b pb-4 mb-6">Sosyal Medya Linkleri</h2>
                        <div className="space-y-4">
                            {Object.keys(settings.social).map((platform) => (
                                <div key={platform}>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{platform}</label>
                                    <input
                                        type="url"
                                        value={settings.social[platform]}
                                        onChange={(e) => handleChange('social', platform, e.target.value)}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                        placeholder={`https://${platform}.com/...`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* SEO TAB */}
                {activeTab === 'seo' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-accent rounded-full mr-3"></span>
                                SEO & Analitik
                            </h2>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Varsayılan Meta Başlık</label>
                                    <input
                                        type="text"
                                        value={settings.seo.metaTitle}
                                        onChange={(e) => handleChange('seo', 'metaTitle', e.target.value)}
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Meta Açıklama</label>
                                    <textarea
                                        rows="3"
                                        value={settings.seo.metaDescription}
                                        onChange={(e) => handleChange('seo', 'metaDescription', e.target.value)}
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Anahtar Kelimeler</label>
                                        <input
                                            type="text"
                                            value={settings.seo.metaKeywords}
                                            onChange={(e) => handleChange('seo', 'metaKeywords', e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                            placeholder="inşaat, mimari, lüks..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Google Analytics ID</label>
                                        <input
                                            type="text"
                                            value={settings.seo.analyticsId}
                                            onChange={(e) => handleChange('seo', 'analyticsId', e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                            placeholder="G-XXXXXXXXXX"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {/* CONTACT TAB */}
                {activeTab === 'contact' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-accent rounded-full mr-3"></span>
                                İletişim Bilgileri
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Şirket Adresi</label>
                                        <textarea
                                            rows="3"
                                            value={settings.contact.address}
                                            onChange={(e) => handleChange('contact', 'address', e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Telefon</label>
                                        <input
                                            type="text"
                                            value={settings.contact.phone}
                                            onChange={(e) => handleChange('contact', 'phone', e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">E-Posta (Genel)</label>
                                        <input
                                            type="email"
                                            value={settings.contact.email}
                                            onChange={(e) => handleChange('contact', 'email', e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Satış/Pazarlama E-Posta</label>
                                        <input
                                            type="email"
                                            value={settings.contact.salesEmail}
                                            onChange={(e) => handleChange('contact', 'salesEmail', e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {/* SOCIAL TAB */}
                {activeTab === 'social' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-1.5 h-6 bg-accent rounded-full mr-3"></span>
                                Sosyal Ağ Linkleri
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {Object.keys(settings.social).map((platform) => (
                                    <div key={platform}>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2 capitalize">{platform}</label>
                                        <input
                                            type="url"
                                            value={settings.social[platform]}
                                            onChange={(e) => handleChange('social', platform, e.target.value)}
                                            className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent outline-none text-sm font-medium transition-all"
                                            placeholder={`https://${platform}.com/...`}
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Settings;
