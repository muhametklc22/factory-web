import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link } from 'react-router-dom';

const Footer = () => {
    const { settings, menu, loading } = useSite();

    if (loading) return null;

    return (
        <footer className="bg-primary-dark text-gray-400 pt-20 pb-10 border-t border-white/5 font-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div>
                        <div className="flex flex-col mb-8 text-white">
                            <span className="font-extrabold text-3xl italic tracking-tighter text-accent leading-none">M</span>
                            <span className="font-black text-xl tracking-[0.2em] uppercase mt-2">
                                {settings?.siteName || 'MODERNA'}
                            </span>
                        </div>
                        <p className="text-xs leading-relaxed mb-8 text-gray-500 uppercase tracking-widest">
                            {settings?.slogan || 'Mimari ve Prestijli Konut Projeleri.'}
                        </p>
                        <div className="flex space-x-4">
                            {settings?.social?.linkedin && <SocialIcon icon={<Linkedin className="h-5 w-5" />} href={settings.social.linkedin} />}
                            {settings?.social?.facebook && <SocialIcon icon={<Facebook className="h-5 w-5" />} href={settings.social.facebook} />}
                            {settings?.social?.instagram && <SocialIcon icon={<Instagram className="h-5 w-5" />} href={settings.social.instagram} />}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 tracking-wide">Hızlı Erişim</h3>
                        <ul className="space-y-4 text-sm">
                            {menu.filter(item => item.isActive).map(item => (
                                <FooterLink key={item.id} text={item.title} href={item.link} />
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 tracking-wide">İletişim</h3>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3 group">
                                <MapPin className="h-5 w-5 text-accent mt-0.5 group-hover:text-white transition-colors" />
                                <span className="text-sm group-hover:text-gray-300 transition-colors">
                                    {settings?.contact?.address || 'Adres bilgisi girilmedi.'}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3 group">
                                <Phone className="h-5 w-5 text-accent group-hover:text-white transition-colors" />
                                <span className="text-sm group-hover:text-gray-300 transition-colors">
                                    {settings?.contact?.phone || '+90 000 000 00 00'}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3 group">
                                <Mail className="h-5 w-5 text-accent group-hover:text-white transition-colors" />
                                <span className="text-sm group-hover:text-gray-300 transition-colors">
                                    {settings?.contact?.email || 'info@example.com'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 tracking-wide">Bülten</h3>
                        <p className="text-sm text-gray-500 mb-4">Gelişmelerden haberdar olmak için e-bültenimize kaydolun.</p>
                        <div className="flex">
                            <input type="email" placeholder="E-Posta Adresiniz" className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-l w-full focus:outline-none focus:border-accent text-sm" />
                            <button className="bg-accent hover:bg-yellow-400 text-primary-dark px-4 py-2 rounded-r transition-colors">
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                    <p>{settings?.copyrightText || '© 2024 Modernaİnşaat. Tüm hakları saklıdır.'}</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
                        <a href="#" className="hover:text-white transition-colors">Kullanım Şartları</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterLink = ({ text, href }) => (
    <li>
        <Link to={href} className="group flex items-center hover:text-accent transition-colors">
            <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
            {text}
        </Link>
    </li>
);

const SocialIcon = ({ icon, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-accent hover:text-primary-dark transition-all duration-300">
        {icon}
    </a>
)

export default Footer;
