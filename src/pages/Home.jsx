import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import { Award, Users, Globe, Zap, Settings, Truck, CheckCircle, Quote, ArrowRight, Factory as FactoryIcon, MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import PageTransition from '../components/PageTransition';
import { useSite } from '../context/SiteContext';

const Home = () => {
    const { stats, hero, loading, settings, about, process, testimonials, cta } = useSite();

    const getIcon = (iconName) => {
        // ... (Keep existing getIcon logic, it handles strings nicely)
        switch (iconName) {
            case "Award": return <Award className="h-8 w-8 text-accent" />;
            case "Users": return <Users className="h-8 w-8 text-accent" />;
            case "Globe": return <Globe className="h-8 w-8 text-accent" />;
            case "Zap": return <Zap className="h-8 w-8 text-accent" />;
            case "Settings": return <Settings className="h-8 w-8 text-accent" />;
            case "CheckCircle": return <CheckCircle className="h-8 w-8 text-accent" />;
            case "Truck": return <Truck className="h-8 w-8 text-accent" />;
            default: return <Award className="h-8 w-8 text-accent" />;
        }
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, ease: "easeOut" }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Yükleniyor...</div>;

    return (
        <PageTransition>
            <div className="bg-gray-50 flex flex-col min-h-screen overflow-x-hidden">
                <Hero />

                {/* Stats Section */}
                <section className="relative z-30 -mt-24 px-4">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="bg-white rounded-2xl shadow-2xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 border-b-4 border-accent"
                        >
                            {stats && stats.filter(s => s.isVisible !== false).map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className="flex justify-center mb-4 p-4 bg-primary/5 rounded-full w-20 h-20 mx-auto items-center group-hover:bg-primary group-hover:bg-opacity-100 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg lg:group-hover:shadow-[0_0_20px_rgba(0,43,73,0.3)]">
                                        {React.isValidElement(stat.icon)
                                            ? React.cloneElement(stat.icon, { className: "h-8 w-8 text-primary group-hover:text-accent transition-colors" })
                                            : React.cloneElement(getIcon(stat.icon), { className: "h-8 w-8 text-primary group-hover:text-accent transition-colors" })
                                        }
                                    </div>
                                    <h3 className="text-4xl font-bold text-primary mb-2 group-hover:text-glow transition-all">{stat.number}{stat.unit}</h3>
                                    <p className="text-gray-500 font-bold uppercase tracking-wider text-xs">{stat.label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* About Summary */}
                {about && (
                    <section className="py-32 max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                            <motion.div {...fadeInUp}>
                                <div className="flex items-center space-x-2 mb-4">
                                    <span className="h-px w-10 bg-accent"></span>
                                    <span className="text-accent font-bold tracking-widest uppercase text-sm">{about.badge || 'Hakkımızda'}</span>
                                </div>
                                <h2 className="text-5xl font-bold text-primary mb-8 leading-tight">{about.title || 'Kurumsal Yapımız'}</h2>
                                <p className="text-gray-600 leading-relaxed mb-8 text-lg font-light">
                                    {about.description}
                                </p>
                                <a href="/about" className="group inline-flex items-center text-primary font-bold border-b-2 border-accent pb-1 hover:text-accent transition-colors">
                                    Daha Fazla Bilgi
                                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                                </a>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="relative"
                            >
                                <div className="absolute -inset-4 bg-accent/20 rounded-2xl transform rotate-3 blur-sm"></div>
                                <div className="bg-gray-900 h-96 w-full rounded-2xl relative z-10 overflow-hidden shadow-2xl group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-black opacity-90" />
                                    {about.image ? (
                                        <img src={about.image} alt="About" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <FactoryIcon className="h-32 w-32 text-white/10 group-hover:text-accent/20 transition-all duration-700 transform group-hover:scale-110" />
                                        </div>
                                    )}
                                    <div className="absolute bottom-0 left-0 p-8">
                                        <div className="text-white font-bold text-2xl">{about.cardTitle || 'Global Standartlar'}</div>
                                        <div className="text-accent text-sm tracking-widest uppercase">{about.cardSubtitle || 'Endüstri 4.0'}</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </section>
                )}

                {/* Process Section */}
                <section className="py-32 bg-primary-dark text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-accent/5 to-transparent pointer-events-none"></div>

                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                        <div className="text-center mb-20">
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="text-accent font-bold tracking-widest uppercase text-sm block mb-4"
                            >
                                Süreçlerimiz
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-5xl font-bold"
                            >
                                Nasıl Çalışıyoruz?
                            </motion.h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {process && process.map((step, index) => (
                                <motion.div
                                    key={step.id || index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2, duration: 0.5 }}
                                    className="relative"
                                >
                                    <div className="glass-dark p-8 rounded-2xl hover:bg-white/10 transition-colors duration-500 h-full border border-white/5 group">
                                        <div className="bg-gradient-to-br from-accent to-yellow-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            {React.isValidElement(step.icon)
                                                ? React.cloneElement(step.icon, { className: "h-8 w-8 text-white" })
                                                : React.cloneElement(getIcon(step.icon), { className: "h-8 w-8 text-white" })
                                            }
                                        </div>
                                        <h4 className="text-xl font-bold mb-3 text-white group-hover:text-accent transition-colors">{step.title}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                                    </div>
                                    {index < process.length - 1 && (
                                        <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-accent/20 z-0">
                                            <ArrowRightIcon className="h-8 w-8" />
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-32 bg-gray-50 relative">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-20">
                            <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-4">Referanslar</h2>
                            <h3 className="text-4xl font-bold text-primary">Müşterilerimiz Ne Diyor?</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {testimonials && testimonials.map((item, index) => (
                                <motion.div
                                    key={item.id || index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -10 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className="bg-white p-10 rounded-2xl shadow-xl relative mt-4 border border-gray-100"
                                >
                                    <div className="absolute -top-6 left-10 bg-gradient-to-br from-primary to-primary-dark text-white p-3 rounded-xl shadow-lg">
                                        <Quote className="h-6 w-6" />
                                    </div>
                                    <p className="text-gray-600 mb-8 mt-6 italic leading-relaxed text-lg">"{item.text}"</p>
                                    <div className="border-t border-gray-100 pt-6 flex items-center">
                                        <div className="h-12 w-12 bg-gray-200 rounded-full flex-shrink-0 mr-4 flex items-center justify-center text-gray-500 font-bold text-xl uppercase">
                                            {item.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-primary text-lg">{item.name}</h5>
                                            <span className="text-xs text-gray-400 uppercase tracking-wide font-bold">{item.role}, {item.company}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Premium Call to Action */}
                {cta && cta.isVisible !== false && (
                    <section className="py-24 relative overflow-hidden">
                        <div className="absolute inset-0 bg-primary-dark">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent"></div>
                        </div>

                        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-6xl font-bold text-white mb-8"
                            >
                                {cta.title || 'Projeniz İçin'} <span className="text-accent">{cta.highlight || 'Hazır Mısınız?'}</span>
                            </motion.h2>
                            <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto font-light">
                                {cta.subtitle || (settings?.contact?.phone ? `Hemen arayın: ${settings.contact.phone}` : 'Hemen iletişime geçin.')}
                            </p>
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href={cta.buttonLink || "/contact"}
                                className="inline-block bg-accent hover:bg-yellow-400 text-primary-dark font-bold text-lg py-5 px-12 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300"
                            >
                                {cta.buttonText || 'Hemen Teklif Alın'}
                            </motion.a>
                        </div>
                    </section>
                )}
            </div>
        </PageTransition>
    );
};

const ArrowRightIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);

export default Home;
