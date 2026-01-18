import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Trash2, CheckCircle, Search, Clock, Info, ShieldAlert } from 'lucide-react';

const Inbox = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await axios.get('http://localhost:3000/messages');
            setMessages(res.data.sort((a, b) => new Date(b.date) - new Date(a.date)));
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu mesajı silmek istediğinize emin misiniz?')) return;
        try {
            await axios.delete(`http://localhost:3000/messages/${id}`);
            setMessages(prev => prev.filter(m => m.id !== id));
        } catch (error) { console.error(error); }
    };

    const handleMarkAsRead = async (id, currentStatus) => {
        try {
            const msg = messages.find(m => m.id === id);
            await axios.put(`http://localhost:3000/messages/${id}`, { ...msg, read: !currentStatus });
            setMessages(prev => prev.map(m => m.id === id ? { ...m, read: !currentStatus } : m));
        } catch (error) { console.error(error); }
    };

    const filteredMessages = messages.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.subject && m.subject.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) return <div className="p-20 text-center"><ShieldAlert className="animate-pulse mx-auto text-accent" size={40} /></div>;

    return (
        <div className="p-8 max-w-7xl mx-auto pb-20 font-outfit">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tighter">İletişim <span className="text-accent">Merkezi</span></h1>
                    <p className="text-gray-500 font-medium tracking-tight">Potansiyel müşterilerinizden gelen tüm talepler burada listelenir.</p>
                </div>
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="İsim veya e-posta ile ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-accent/20 transition-all font-medium text-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {filteredMessages.length === 0 ? (
                    <div className="p-20 bg-white rounded-[2.5rem] border border-gray-100 text-center shadow-sm">
                        <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-gray-300">
                            <Mail size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Henüz Mesaj Yok</h3>
                        <p className="text-gray-500 text-sm max-w-xs mx-auto">Sitenizdeki iletişim formu üzerinden mesaj geldiğinde burada görünecektir.</p>
                    </div>
                ) : (
                    filteredMessages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`relative bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 ${!msg.read ? 'ring-2 ring-accent/20 bg-gradient-to-r from-accent/5 to-transparent' : ''}`}
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${!msg.read ? 'bg-accent text-white' : 'bg-gray-100 text-gray-400'}`}>
                                        {msg.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-black text-gray-900 leading-tight">{msg.name}</h3>
                                        <p className="text-xs font-bold text-gray-400 tracking-tight">{msg.email}</p>
                                    </div>
                                    {!msg.read && <span className="text-[10px] font-black bg-accent text-white px-3 py-1 rounded-full uppercase tracking-widest">YENİ</span>}
                                </div>
                                <div className="flex items-center text-xs font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-xl">
                                    <Clock size={14} className="mr-2" />
                                    {new Date(msg.date).toLocaleDateString('tr-TR')} &bull; {new Date(msg.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-sm font-black text-accent uppercase tracking-widest mb-3">{msg.subject || 'Konu Belirtilmedi'}</h4>
                                <p className="text-gray-600 font-medium leading-relaxed whitespace-pre-line text-sm max-w-4xl">{msg.message}</p>
                            </div>

                            <div className="flex items-center gap-4 pt-6 border-t border-gray-50">
                                <button
                                    onClick={() => handleMarkAsRead(msg.id, msg.read)}
                                    className={`flex items-center text-[11px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl transition-all ${msg.read ? 'bg-gray-50 text-gray-400 hover:bg-gray-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
                                >
                                    <CheckCircle size={16} className="mr-2" />
                                    {msg.read ? 'Okunmadı' : 'Okundu Yap'}
                                </button>
                                <button
                                    onClick={() => handleDelete(msg.id)}
                                    className="flex items-center text-[11px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-all"
                                >
                                    <Trash2 size={16} className="mr-2" />
                                    Sil
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Inbox;
