import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Eye, MousePointer, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const data = [
        { name: 'Pzt', visit: 4000, view: 2400 },
        { name: 'Sal', visit: 3000, view: 1398 },
        { name: 'Çar', visit: 2000, view: 9800 },
        { name: 'Per', visit: 2780, view: 3908 },
        { name: 'Cum', visit: 1890, view: 4800 },
        { name: 'Cmt', visit: 2390, view: 3800 },
        { name: 'Paz', visit: 3490, view: 4300 },
    ];

    const stats = [
        { label: 'Toplam Ziyaretçi', value: '12,345', sub: '+12% geçen haftaya göre', icon: <Users size={24} className="text-blue-500" />, bg: 'bg-blue-50' },
        { label: 'Sayfa Görüntüleme', value: '45,678', sub: '+5% geçen haftaya göre', icon: <Eye size={24} className="text-purple-500" />, bg: 'bg-purple-50' },
        { label: 'Tıklama Oranı', value: '%15.4', sub: '+2.4% geçen haftaya göre', icon: <MousePointer size={24} className="text-green-500" />, bg: 'bg-green-50' },
        { label: 'Dönüşüm', value: '1,234', sub: '+8% geçen haftaya göre', icon: <TrendingUp size={24} className="text-orange-500" />, bg: 'bg-orange-50' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Panel Özeti</h2>
                <p className="text-gray-500">Site performansınızı buradan takip edebilirsiniz.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.bg} p-3 rounded-lg`}>
                                {stat.icon}
                            </div>
                            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                {stat.sub.split(' ')[0]}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold mb-6">Ziyaretçi Grafiği</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="name" stroke="#888888" />
                                <YAxis stroke="#888888" />
                                <Tooltip />
                                <Line type="monotone" dataKey="visit" stroke="#002B49" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold mb-6">Etkileşim Analizi</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="name" stroke="#888888" />
                                <YAxis stroke="#888888" />
                                <Tooltip />
                                <Bar dataKey="view" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
