import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Plus, Trash2, Edit, Save, Shield, ShieldAlert, X } from 'lucide-react';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingUser, setEditingUser] = useState(null); // ID or null
    const [newUserMode, setNewUserMode] = useState(false);

    // Form States
    const [formData, setFormData] = useState({ username: '', email: '', role: 'editor', password: '' });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:3000/users');
            setUsers(res.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) return;
        try {
            await axios.delete(`http://localhost:3000/users/${id}`);
            setUsers(prev => prev.filter(u => u.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const handleSave = async () => {
        if (!formData.username || !formData.password) return alert('Kullanıcı adı ve şifre zorunludur');

        try {
            if (editingUser) {
                // Update
                const res = await axios.put(`http://localhost:3000/users/${editingUser}`, { ...formData, id: editingUser });
                setUsers(prev => prev.map(u => u.id === editingUser ? res.data : u));
            } else {
                // Create
                const res = await axios.post('http://localhost:3000/users', { ...formData, id: Date.now().toString() });
                setUsers([...users, res.data]);
            }
            resetForm();
        } catch (error) {
            console.error(error);
            alert('İşlem başarısız');
        }
    };

    const startEdit = (user) => {
        setEditingUser(user.id);
        setFormData(user);
        setNewUserMode(true);
    };

    const resetForm = () => {
        setEditingUser(null);
        setNewUserMode(false);
        setFormData({ username: '', email: '', role: 'editor', password: '' });
    };

    if (loading) return <div className="p-10">Kullanıcılar yükleniyor...</div>;

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Kullanıcı Yönetimi</h1>
                {!newUserMode && (
                    <button onClick={() => setNewUserMode(true)} className="bg-primary hover:bg-primary-light text-white font-bold py-2 px-6 rounded-lg flex items-center transition-colors">
                        <Plus size={20} className="mr-2" /> Yeni Kullanıcı
                    </button>
                )}
            </div>

            {/* User Form */}
            {newUserMode && (
                <div className="bg-white p-6 rounded-xl shadow-lg border border-primary/20 mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-700">{editingUser ? 'Kullanıcıyı Düzenle' : 'Yeni Kullanıcı Ekle'}</h2>
                        <button onClick={resetForm} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Kullanıcı Adı</label>
                            <input
                                type="text"
                                value={formData.username}
                                onChange={e => setFormData({ ...formData, username: e.target.value })}
                                className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">E-Posta</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Şifre</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                                placeholder={editingUser ? 'Değiştirmek için yeni şifre girin' : ''}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Rol</label>
                            <select
                                value={formData.role}
                                onChange={e => setFormData({ ...formData, role: e.target.value })}
                                className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary outline-none"
                            >
                                <option value="admin">Admin</option>
                                <option value="editor">Editör</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-8 rounded flex items-center">
                            <Save size={18} className="mr-2" /> Kaydet
                        </button>
                    </div>
                </div>
            )}

            {/* Users List */}
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="text-left py-4 px-6 text-sm font-bold text-gray-600 uppercase">Kullanıcı</th>
                            <th className="text-left py-4 px-6 text-sm font-bold text-gray-600 uppercase">Rol</th>
                            <th className="text-right py-4 px-6 text-sm font-bold text-gray-600 uppercase">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            {user.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-800">{user.username}</div>
                                            <div className="text-xs text-gray-500">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                        {user.role === 'admin' ? <ShieldAlert size={12} className="mr-1" /> : <Shield size={12} className="mr-1" />}
                                        {user.role.toUpperCase()}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => startEdit(user)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit size={18} /></button>
                                        <button onClick={() => handleDelete(user.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Users;
