import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import axios from 'axios';
import PageTransition from '../components/PageTransition';
import { useSite } from '../context/SiteContext';

const Contact = () => {
    const { settings } = useSite();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'Genel Bilgi',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, sending, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            await axios.post('http://localhost:3000/messages', {
                ...formData,
                date: new Date().toISOString(),
                read: false
            });
            setStatus('success');
            setFormData({ name: '', email: '', subject: 'Genel Bilgi', message: '' });

            setTimeout(() => setStatus('idle'), 3000);
        } catch (error) {
            console.error(error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    const contactInfo = settings?.contact || {};

    return (
        <PageTransition>
            <div className="bg-gray-50 min-h-screen py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-primary mb-4">İletişime Geçin</h1>
                        <p className="text-gray-600">Projeleriniz ve sorularınız için bize ulaşın.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Contact Info */}
                        <div className="bg-white p-8 rounded-lg shadow-lg h-full">
                            <h2 className="text-2xl font-bold text-primary mb-6">Ofis & Fabrika</h2>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-primary/10 p-3 rounded-full">
                                        <MapPin className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">Adres</h3>
                                        <p className="text-gray-600">{contactInfo.address || 'Organize Sanayi Bölgesi, 4. Cadde No: 12 Başakşehir / İstanbul'}</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-primary/10 p-3 rounded-full">
                                        <Phone className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">Telefon</h3>
                                        <p className="text-gray-600">{contactInfo.phone || '+90 (212) 555 00 00'}</p>
                                        <p className="text-gray-500 text-sm">Hafta içi 08:00 - 18:00</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-primary/10 p-3 rounded-full">
                                        <Mail className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">E-Posta</h3>
                                        <p className="text-gray-600">{contactInfo.email || 'info@fabrikacorp.com'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 h-64 bg-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden group">
                                {/* Map Placeholder - Could be made dynamic if we had map URL in settings */}
                                <div className="absolute inset-0 bg-gray-300"></div>
                                <span className="relative z-10 text-gray-500 font-semibold group-hover:scale-105 transition-transform">Harita</span>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-primary mb-6">Mesaj Gönderin</h2>
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Adınız Soyadınız</label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                        placeholder="Adınız"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">E-Posta Adresiniz</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                        placeholder="kullanici@mail.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Konu</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                    >
                                        <option>Genel Bilgi</option>
                                        <option>Ürün Talebi</option>
                                        <option>Teknik Destek</option>
                                        <option>İnsan Kaynakları</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mesajınız</label>
                                    <textarea
                                        required
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                        placeholder="Mesajınızı buraya yazınız..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending' || status === 'success'}
                                    className={`w-full font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center text-white
                                        ${status === 'success' ? 'bg-green-600 hover:bg-green-700' :
                                            status === 'error' ? 'bg-red-600 hover:bg-red-700' :
                                                'bg-primary hover:bg-primary-light'
                                        }
                                    `}
                                >
                                    {status === 'sending' && <span className="animate-pulse">Gönderiliyor...</span>}
                                    {status === 'success' && '✨ Mesajınız İletildi!'}
                                    {status === 'error' && 'Hata Oluştu, Tekrar Deneyin'}
                                    {status === 'idle' && <><Send className="w-5 h-5 mr-2" /> Gönder</>}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Contact;
