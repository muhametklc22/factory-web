import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Eye, Mail, Layout, TrendingUp, Loader } from 'lucide-react';

const Dashboard = () => {
    const [statsData, setStatsData] = useState({
        projects: 0,
        messages: 0,
        users: 0,
        visits: 1240 // Symbolic for now
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [projectsRes, messagesRes, usersRes] = await Promise.all([
                    axios.get('http://localhost:3000/products'),
                    axios.get('http://localhost:3000/messages'),
                    axios.get('http://localhost:3000/users')
                ]);
                setStatsData({
                    projects: projectsRes.data.length,
                    messages: messagesRes.data.length,
                    users: usersRes.data.length,
                    visits: 1240
                });
                setLoading(false);
            } catch (err) {
                console.error("Dashboard data error:", err);
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const chartData = [
        { name: 'Pzt', view: 400, visit: 240 },
        { name: 'Sal', view: 300, visit: 139 },
        { name: 'Çar', view: 200, visit: 980 },
        { name: 'Per', view: 278, visit: 390 },
        { name: 'Cum', view: 189, visit: 480 },
        { name: 'Cmt', view: 239, visit: 380 },
        { name: 'Paz', view: 349, visit: 430 },
    ];

    const statsConfig = [
        { label: 'Toplam Proje', value: statsData.projects, sub: 'Aktif Portfolyo', icon: <Layout size={24} className="text-amber-600" />, bg: 'bg-amber-50' },
        { label: 'Gelen Mesajlar', value: statsData.messages, sub: 'Bekleyen Yanıtlar', icon: <Mail size={24} className="text-blue-600" />, bg: 'bg-blue-50' },
        { label: 'Sistem Kullanıcıları', value: statsData.users, sub: 'Yetkili Kişiler', icon: <Users size={24} className="text-purple-600" />, bg: 'bg-purple-50' },
        { label: 'Tahmini Ziyaret', value: statsData.visits, sub: '+12% bu ay', icon: <TrendingUp size={24} className="text-emerald-600" />, bg: 'bg-emerald-50' },
    ];

    if (loading) return (
        <div className="h-full flex items-center justify-center p-20">
            <Loader className="animate-spin text-accent" size={40} />
        </div>
    );

    return (
        <div className="p-8 space-y-10 max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">Panel <span className="text-accent">Özeti</span></h2>
                    <p className="text-gray-500 font-medium">Platformunuzun anlık performans verileri.</p>
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Son Güncelleme</p>
                    <p className="text-sm font-bold text-gray-700">{new Date().toLocaleDateString('tr-TR')} {new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {statsConfig.map((stat, index) => (
                    <div key={index} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1 group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`${stat.bg} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-gray-900 mb-1">{stat.value}</h3>
                        <p className="text-sm font-bold text-gray-800 mb-1">{stat.label}</p>
                        <p className="text-xs text-gray-400 font-medium">{stat.sub}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black text-gray-900">Ziyaretçi Analizi</h3>
                        <select className="bg-gray-50 border-none text-xs font-bold rounded-lg px-4 py-2 outline-none">
                            <option>Son 7 Gün</option>
                            <option>Son 30 Gün</option>
                        </select>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontWeight: 700 }}
                                />
                                <Line type="monotone" dataKey="visit" stroke="#c2a16d" strokeWidth={4} dot={{ r: 6, fill: '#c2a16d', strokeWidth: 4, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black text-gray-900">Etkileşim Oranı</h3>
                        <div className="flex space-x-2">
                            <div className="w-3 h-3 bg-primary rounded-full"></div>
                            <div className="text-[10px] font-black text-gray-400 uppercase">Sayfa Görüntüleme</div>
                        </div>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }} />
                                <Tooltip
                                    cursor={{ fill: '#f9fafb' }}
                                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontWeight: 700 }}
                                />
                                <Bar dataKey="view" fill="#111827" radius={[10, 10, 10, 10]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
