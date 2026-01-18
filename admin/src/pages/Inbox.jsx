import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Trash2, CheckCircle, Search, Clock } from 'lucide-react';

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
        } catch (error) {
            console.error(error);
        }
    };

    const handleMarkAsRead = async (id, currentStatus) => {
        try {
            const msg = messages.find(m => m.id === id);
            await axios.put(`http://localhost:3000/messages/${id}`, { ...msg, read: !currentStatus });
            setMessages(prev => prev.map(m => m.id === id ? { ...m, read: !currentStatus } : m));
        } catch (error) {
            console.error(error);
        }
    };

    const filteredMessages = messages.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="p-10">Mesajlar yükleniyor...</div>;

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gelen Kutusu</h1>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Mesajlarda ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none w-64"
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                {filteredMessages.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                        <Mail className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                        <p>Henüz hiç mesajınız yok veya aramanızla eşleşen mesaj bulunamadı.</p>
                    </div>
                ) : (
                    <div className="divide-y">
                        {filteredMessages.map((msg) => (
                            <div key={msg.id} className={`p-6 hover:bg-gray-50 transition-colors ${!msg.read ? 'bg-blue-50/50' : ''}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center space-x-3">
                                        <h3 className={`font-bold text-lg ${!msg.read ? 'text-primary' : 'text-gray-700'}`}>{msg.name}</h3>
                                        <span className="text-sm text-gray-500">&lt;{msg.email}&gt;</span>
                                        {!msg.read && <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">YENİ</span>}
                                    </div>
                                    <div className="text-sm text-gray-400 flex items-center">
                                        <Clock size={14} className="mr-1" />
                                        {new Date(msg.date).toLocaleDateString('tr-TR')} {new Date(msg.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>

                                <h4 className="font-semibold text-gray-800 mb-2">{msg.subject}</h4>
                                <p className="text-gray-600 leading-relaxed mb-4 whitespace-pre-line">{msg.message}</p>

                                <div className="flex justify-start space-x-4">
                                    <button
                                        onClick={() => handleMarkAsRead(msg.id, msg.read)}
                                        className={`flex items-center text-sm font-medium px-3 py-1.5 rounded transition-colors ${msg.read ? 'text-gray-500 hover:bg-gray-200' : 'text-green-600 bg-green-50 hover:bg-green-100'}`}
                                    >
                                        <CheckCircle size={16} className="mr-2" />
                                        {msg.read ? 'Okunmadı Olarak İşaretle' : 'Okundu Olarak İşaretle'}
                                    </button>
                                    <button
                                        onClick={() => handleDelete(msg.id)}
                                        className="flex items-center text-sm font-medium px-3 py-1.5 rounded text-red-500 hover:bg-red-50 transition-colors"
                                    >
                                        <Trash2 size={16} className="mr-2" />
                                        Sil
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Inbox;
