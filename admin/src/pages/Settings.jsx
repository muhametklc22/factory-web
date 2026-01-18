import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, Globe, Search, Phone, Share2, Loader } from 'lucide-react';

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
            // Handle nested objects like seo.metaTitle or contact.phone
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
        e.preventDefault();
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
                    <h1 className="text-3xl font-bold text-gray-800">Genel Ayarlar</h1>
                    <p className="text-gray-500">Sitenin temel yapılandırmasını buradan yönetebilirsiniz.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-primary hover:bg-primary-light text-white font-bold py-2 px-6 rounded-lg flex items-center shadow-lg transition-all disabled:opacity-50"
                >
                    {saving ? <Loader className="animate-spin mr-2 h-5 w-5" /> : <Save className="mr-2 h-5 w-5" />}
                    Değişiklikleri Kaydet
                </button>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm border border-gray-100 mb-6 w-fit">
                {[
                    { id: 'general', label: 'Genel', icon: Globe },
                    { id: 'seo', label: 'SEO & Analitik', icon: Search },
                    { id: 'contact', label: 'İletişim', icon: Phone },
                    { id: 'social', label: 'Sosyal Medya', icon: Share2 },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                ? 'bg-primary text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        <tab.icon className="w-4 h-4 mr-2" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Forms */}
            <form className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">

                {/* GENERAL TAB */}
                {activeTab === 'general' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold border-b pb-4 mb-6">Site Kimliği</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Site Adı</label>
                                <input
                                    type="text"
                                    value={settings.siteName}
                                    onChange={(e) => handleChange(null, 'siteName', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Slogan</label>
                                <input
                                    type="text"
                                    value={settings.slogan}
                                    onChange={(e) => handleChange(null, 'slogan', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Footer Copyright Metni</label>
                                <input
                                    type="text"
                                    value={settings.copyrightText}
                                    onChange={(e) => handleChange(null, 'copyrightText', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                            <div className="flex items-center space-x-3 mt-6">
                                <input
                                    type="checkbox"
                                    id="maintenance"
                                    checked={settings.maintenanceMode}
                                    onChange={(e) => handleChange(null, 'maintenanceMode', e.target.checked)}
                                    className="w-5 h-5 text-primary rounded focus:ring-primary"
                                />
                                <label htmlFor="maintenance" className="font-medium text-gray-700">Bakım Modunu Aktifleştir</label>
                            </div>
                        </div>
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

            </form>
        </div>
    );
};

export default Settings;
