import React, { useState } from 'react';
import { Send } from 'lucide-react';
import axios from 'axios';
import PageTransition from '../components/PageTransition';
import { useSite } from '../context/SiteContext';

const Contact = () => {
    const { settings, loading } = useSite();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'Genel Bilgi',
        message: ''
    });
    const [status, setStatus] = useState('idle');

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

    if (loading) return <div className="min-h-screen bg-white" />;

    const contactInfo = settings?.contact || {};

    return (
        <PageTransition>
            <div className="bg-white min-h-screen font-outfit pt-20">
                <div className="bg-primary py-32 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className="relative z-10 max-w-4xl mx-auto px-6">
                        <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">İLETİŞİM</span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter">Bizimle <br /><span className="italic font-light text-accent">Bağlantı Kurun</span></h1>
                        <p className="text-gray-400 font-light text-lg">Projeleriniz için özel çözümler ve danışmanlık.</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 py-40">
                    <div className="grid md:grid-cols-5 gap-24 items-start">
                        {/* Contact Info - Column 1 (2/5) */}
                        <div className="md:col-span-2 space-y-16">
                            <div>
                                <h2 className="text-3xl font-bold text-primary mb-12 tracking-tight">Merkez Ofis</h2>
                                <div className="space-y-12">
                                    <div className="group">
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="w-10 h-px bg-accent"></div>
                                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-accent">KONUM</span>
                                        </div>
                                        <p className="text-primary text-lg font-light leading-relaxed">
                                            {contactInfo.address || 'Moderna Tower, Floor 42, Levent / İstanbul'}
                                        </p>
                                    </div>

                                    <div className="group">
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="w-10 h-px bg-accent"></div>
                                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-accent">TELEFON</span>
                                        </div>
                                        <p className="text-primary text-2xl font-bold tracking-tighter">
                                            {contactInfo.phone || '+90 (212) 999 00 00'}
                                        </p>
                                    </div>

                                    <div className="group">
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="w-10 h-px bg-accent"></div>
                                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-accent">E-POSTA</span>
                                        </div>
                                        <p className="text-primary text-lg font-light border-b border-primary/10 w-fit pb-1 hover:border-accent transition-all">
                                            {contactInfo.email || 'hello@modernainsaat.com'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form - Column 2 (3/5) */}
                        <div className="md:col-span-3 bg-gray-50 p-12 md:p-20 shadow-sm border border-gray-100">
                            <h2 className="text-3xl font-bold text-primary mb-12">Proje Talebi Formu</h2>
                            <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleSubmit}>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">İsim Soyisim</label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none font-light text-primary transition-all transition-duration-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">E-Posta</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none font-light text-primary transition-all"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">İlginiz</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none font-light text-primary transition-all"
                                    >
                                        <option>Mimari Tasarım</option>
                                        <option>Konut Projeleri</option>
                                        <option>Ticari Yapılar</option>
                                        <option>Danışmanlık</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Mesajınız</label>
                                    <textarea
                                        required
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none font-light text-primary transition-all resize-none"
                                    ></textarea>
                                </div>
                                <div className="md:col-span-2 pt-8">
                                    <button
                                        type="submit"
                                        disabled={status === 'sending' || status === 'success'}
                                        className={`group flex items-center space-x-6 text-[11px] font-extrabold tracking-[0.4em] uppercase transition-all duration-500
                                            ${status === 'success' ? 'text-green-600' : 'text-primary hover:text-accent'}
                                        `}
                                    >
                                        <span>
                                            {status === 'sending' ? 'GÖNDERİLİYOR' : status === 'success' ? 'MESAJINIZ ALINDI' : 'FORMU GÖNDERİN'}
                                        </span>
                                        <div className="relative">
                                            <div className="w-16 h-px bg-primary group-hover:bg-accent group-hover:w-24 transition-all duration-500"></div>
                                            <Send className="w-3 h-3 absolute -right-2 -top-1" />
                                        </div>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Contact;
