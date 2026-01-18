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
        <nav className={`fixed w-full z-50 transition-all duration-500 font-outfit ${scrolled ? 'bg-white/95 backdrop-blur-2xl shadow-2xl py-4 border-b border-gray-100' : 'bg-transparent py-8'}`}>
            {/* Subtle Gradient Overlay for non-scrolled state to help visibility */}
            {!scrolled && <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent h-32 -z-10" />}

            <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className={`w-12 h-12 flex items-center justify-center border-2 transition-all duration-500 ${scrolled ? 'border-primary bg-primary text-accent' : 'border-accent bg-transparent text-white'}`}>
                            <span className="font-extrabold text-2xl italic tracking-tighter">M</span>
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-black text-xl tracking-[0.2em] uppercase leading-none drop-shadow-md transition-colors ${scrolled ? 'text-primary' : 'text-white'}`}>
                                {settings?.siteName || 'MODERNA'}
                            </span>
                            <span className={`text-[8px] tracking-[0.4em] uppercase font-light mt-1 transition-colors ${scrolled ? 'text-gray-400' : 'text-accent'}`}>
                                ARCHITECTURE & DESIGN
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-12">
                        {menu.filter(item => item.isActive).map((item) => (
                            <Link
                                key={item.id}
                                to={item.link}
                                className={`text-[12px] font-black uppercase tracking-[0.2em] transition-all relative group/link drop-shadow-lg
                                    ${location.pathname === item.link ? 'text-accent' : (scrolled ? 'text-primary' : 'text-white hover:text-accent')}
                                `}
                            >
                                {item.title}
                                <span className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-300 ${location.pathname === item.link ? 'w-full' : 'w-0 group-hover/link:w-full'}`}></span>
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
