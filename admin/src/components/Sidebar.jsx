import React from 'react';
import { LayoutDashboard, Settings, FileText, Mail, Users, LogOut, Layout } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Panel', path: '/' },
        { icon: <Layout size={20} />, label: 'Proje Yönetimi', path: '/projects' },
        { icon: <FileText size={20} />, label: 'İçerik Yönetimi', path: '/content' },
        { icon: <Mail size={20} />, label: 'Gelen Kutusu', path: '/inbox' },
        { icon: <Users size={20} />, label: 'Kullanıcılar', path: '/users' },
        { icon: <Settings size={20} />, label: 'Genel Ayarlar', path: '/settings' },
    ];

    return (
        <div className="w-64 bg-primary text-white fixed h-full flex flex-col shadow-xl z-50 border-r border-white/5">
            <div className="p-6 border-b border-white/10 flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-primary-dark">M</div>
                <span className="text-xl font-bold tracking-tight">Moderna<span className="text-accent">Admin</span></span>
            </div>

            <nav className="flex-1 py-6 px-4 space-y-2">
                {menuItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group
                            ${location.pathname === item.path
                                ? 'bg-accent text-primary-dark font-bold shadow-lg shadow-accent/20'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }
                        `}
                    >
                        <span className={location.pathname === item.path ? 'text-primary-dark' : 'group-hover:text-accent transition-colors'}>
                            {item.icon}
                        </span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-white/10">
                <button className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors">
                    <LogOut size={20} />
                    <span>Çıkış Yap</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
