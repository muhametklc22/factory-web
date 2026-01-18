import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSite } from '../context/SiteContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Safely access context data
    const { settings, menu, loading } = useSite();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    if (loading) return null; // Or a simple loader

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${scrolled ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
                            {/* Simple dynamic logo logic could go here, using first letter */}
                            <span className="font-bold text-xl">{settings?.siteName?.charAt(0) || 'F'}</span>
                        </div>
                        <span className={`font-bold text-2xl tracking-tighter ${scrolled ? 'text-primary' : 'text-white'}`}>
                            {settings?.siteName || 'FabrikaCorp'}
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {menu.filter(item => item.isActive).map((item) => (
                            <Link
                                key={item.id}
                                to={item.link}
                                className={`text-sm font-bold uppercase tracking-wider transition-colors relative hover:text-accent
                                    ${location.pathname === item.link ? 'text-accent' : (scrolled ? 'text-gray-700' : 'text-gray-200')}
                                `}
                            >
                                {item.title}
                                {location.pathname === item.link && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-gray-800' : 'text-white'}>
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {menu.filter(item => item.isActive).map((item) => (
                                <Link
                                    key={item.id}
                                    to={item.link}
                                    className={`block px-3 py-4 rounded-md text-base font-bold text-center border-b border-gray-100 ${location.pathname === item.link ? 'text-accent bg-gray-50' : 'text-gray-700 hover:text-accent'}`}
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
