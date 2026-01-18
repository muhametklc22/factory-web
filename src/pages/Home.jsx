import React, { useState } from 'react';
import Hero from '../components/Hero';
import { Award, Users, Globe, Zap, Quote, Building, Home as HomeIcon, PenTool, Layers, Layout, Key, Building2, Ruler, Paintbrush } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { useSite } from '../context/SiteContext';
import ProjectModal from '../components/ProjectModal';

const Home = () => {
    const { stats, loading, about, process, testimonials, cta, products } = useSite();
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleProjectClick = (project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const getIcon = (iconName) => {
        switch (iconName) {
            case "Award": return <Award className="h-6 w-6" />;
            case "Users": return <Users className="h-6 w-6" />;
            case "Globe": return <Globe className="h-6 w-6" />;
            case "Zap": return <Zap className="h-6 w-6" />;
            case "Building": return <Building className="h-6 w-6" />;
            case "Home": return <HomeIcon className="h-6 w-6" />;
            case "PenTool": return <PenTool className="h-6 w-6" />;
            case "Layers": return <Layers className="h-6 w-6" />;
            case "Layout": return <Layout className="h-6 w-6" />;
            case "Key": return <Key className="h-6 w-6" />;
            case "Building2": return <Building2 className="h-6 w-6" />;
            case "Ruler": return <Ruler className="h-6 w-6" />;
            case "Paintbrush": return <Paintbrush className="h-6 w-6" />;
            default: return <Award className="h-6 w-6" />;
        }
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: "circOut" }
    };

    if (loading) return (
        <div className="min-h-screen bg-white flex items-center justify-center font-outfit">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <PageTransition>
            <div className="bg-white font-outfit overflow-x-hidden">
                <Hero />

                {/* Stats Section - Minimal Architecture Style */}
                <section className="relative z-30 -mt-20 px-6">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="bg-primary text-white p-12 md:p-16 grid grid-cols-1 md:grid-cols-4 gap-12 border-b-8 border-accent"
                        >
                            {stats && stats.filter(s => s.isActive !== false).map((stat, index) => (
                                <div key={index} className="flex flex-col items-center md:items-start border-l border-white/10 pl-8 first:border-0">
                                    <span className="text-accent mb-4 block">
                                        {getIcon(stat.icon)}
                                    </span>
                                    <h3 className="text-4xl font-extralight mb-1">{stat.number}</h3>
                                    <p className="text-gray-400 text-[10px] uppercase tracking-[0.3em] font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Services Preview Section - Luxury Grid */}
                <section className="py-40 bg-gray-50/50">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-24">
                            <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">UZMANLIK ALANLARIMIZ</span>
                            <h2 className="text-4xl md:text-6xl font-extrabold text-primary tracking-tighter">Mimari <span className="italic font-light text-accent">Mükemmelik</span></h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-gray-200 border border-gray-200">
                            {[
                                { title: 'Konut ve Rezidans', desc: 'Lüks yaşamın sınırlarını zorlayan, estetik ve konfor odaklı projeler.', icon: 'Building2' },
                                { title: 'Mimari Tasarım', desc: 'Sürece vizyon katan, modern ve sürdürülebilir tasarım çözümleri.', icon: 'Ruler' },
                                { title: 'İç Mimari', desc: 'Mekanlara ruh katan, kişiselleştirilmiş dekorasyon ve uygulama.', icon: 'Paintbrush' }
                            ].map((service, idx) => (
                                <div key={idx} className="bg-white p-16 hover:bg-primary hover:text-white transition-all duration-700 group">
                                    <div className="text-accent mb-10 group-hover:scale-110 transition-transform duration-500">
                                        {getIcon(service.icon)}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-6 tracking-tight">{service.title}</h3>
                                    <p className="text-gray-400 font-light leading-relaxed mb-10 group-hover:text-gray-300 transition-colors">{service.desc}</p>
                                    <Link to="/hizmetler" className="inline-flex items-center text-[10px] font-black tracking-widest uppercase border-b border-accent pb-2">
                                        DETAYLARI GÖR
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* About Section - Luxury Gallery Style */}
                {about && (
                    <section className="py-40 max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                            <motion.div {...fadeInUp} className="relative order-2 lg:order-1">
                                <div className="aspect-[4/5] bg-gray-100 rounded-sm overflow-hidden shadow-2xl">
                                    {about.image ? (
                                        <img src={about.image} alt="Architecture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-200">
                                            <Building size={120} strokeWidth={1} />
                                        </div>
                                    )}
                                </div>
                                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent p-12 text-primary-dark hidden md:flex flex-col justify-end">
                                    <h4 className="text-4xl font-bold mb-2">15</h4>
                                    <p className="text-[10px] uppercase tracking-widest font-bold">Yıllık Tecrübe</p>
                                </div>
                            </motion.div>

                            <motion.div {...fadeInUp} className="order-1 lg:order-2">
                                <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">Hakkımızda</span>
                                <h2 className="text-4xl md:text-6xl font-extrabold text-primary mb-10 leading-tight">
                                    {about.title}
                                </h2>
                                <p className="text-gray-500 leading-relaxed mb-12 text-lg font-light">
                                    {about.description}
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                    <div className="border-l-2 border-accent pl-6">
                                        <h5 className="font-bold text-primary mb-2">Modern Mimari</h5>
                                        <p className="text-xs text-gray-400 font-light">Sınırları zorlayan estetik ve fonksiyonel tasarımlar.</p>
                                    </div>
                                    <div className="border-l-2 border-accent pl-6">
                                        <h5 className="font-bold text-primary mb-2">Güvenli Yapı</h5>
                                        <p className="text-xs text-gray-400 font-light">En yüksek mühendislik standartlarında üretim.</p>
                                    </div>
                                </div>
                                <Link to="/hakkimizda" className="inline-flex items-center space-x-4 group text-primary font-bold tracking-widest text-xs">
                                    <span>HİKAYEMİZİ KEŞFEDİN</span>
                                    <span className="w-12 h-px bg-primary group-hover:w-16 transition-all duration-300"></span>
                                </Link>
                            </motion.div>
                        </div>
                    </section>
                )}

                {/* Completed Projects - Portfolio Section */}
                <section className="py-40 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                            <div>
                                <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">PORTFOLYO</span>
                                <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tighter">Tamamlanmış <br /><span className="italic font-light text-accent">İmza Projeler</span></h2>
                            </div>
                            <Link to="/projeler" className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary border-b-2 border-accent pb-2 hover:text-accent transition-colors">
                                TÜM PROJELERİ GÖRÜN
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            {products?.slice(0, 4).map((project, idx) => (
                                <motion.div
                                    key={project.id}
                                    {...fadeInUp}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group cursor-pointer"
                                    onClick={() => handleProjectClick(project)}
                                >
                                    <div className="aspect-[16/10] bg-gray-100 relative overflow-hidden mb-8 group shadow-2xl">
                                        <img
                                            src={project.image}
                                            alt={project.name}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />

                                        {/* Dynamic Status Badge */}
                                        <div className="absolute top-6 left-6 z-20 flex items-center space-x-2">
                                            <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest shadow-2xl flex items-center ${project.status === 'Tamamlandı' ? 'bg-green-500 text-white' :
                                                project.status === 'Devam Ediyor' ? 'bg-blue-600 text-white' :
                                                    'bg-accent text-primary'
                                                }`}>
                                                {project.status === 'Devam Ediyor' && (
                                                    <span className="relative flex h-2 w-2 mr-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-100"></span>
                                                    </span>
                                                )}
                                                {project.status}
                                            </span>
                                        </div>

                                        {/* Category Badge */}
                                        <div className="absolute bottom-6 right-6 z-20">
                                            <span className="bg-white/95 backdrop-blur-md px-4 py-2 text-[9px] font-black text-primary tracking-widest uppercase rounded-sm border border-gray-100">
                                                {project.category}
                                            </span>
                                        </div>

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                                            <div className="w-16 h-16 border border-white/30 rounded-full flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500">
                                                <div className="w-2 h-2 bg-white rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Project Info */}
                                    <div className="relative">
                                        <h3 className="text-2xl font-black text-primary mb-2 group-hover:text-accent transition-colors tracking-tighter">{project.name}</h3>

                                        <div className="flex items-center space-x-6 mb-6">
                                            <div className="flex flex-col">
                                                <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-1">Konum</span>
                                                <span className="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center">
                                                    <span className="w-1 h-1 bg-accent rounded-full mr-2"></span>
                                                    {project.location || 'İstanbul'}
                                                </span>
                                            </div>
                                            <div className="flex flex-col border-l border-gray-100 pl-6">
                                                <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-1">Özellik</span>
                                                <span className="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center">
                                                    <span className="w-1 h-1 bg-accent rounded-full mr-2"></span>
                                                    {project.area || 'Modern Mimari'}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="text-gray-500 font-light text-sm leading-relaxed line-clamp-2 max-w-xl mb-8">{project.desc}</p>

                                        <div className="flex items-center space-x-4 text-[9px] font-black tracking-widest uppercase text-primary border-b border-primary/10 pb-2 w-fit group-hover:border-accent group-hover:text-accent transition-all duration-500 cursor-pointer">
                                            <span>PROJEYİ İNCELE</span>
                                            <div className="w-8 h-px bg-primary group-hover:bg-accent group-hover:w-16 transition-all duration-500"></div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process Section - Dark Architecture Style */}
                <section className="py-40 bg-primary text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-5" />
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                            <div className="max-w-2xl">
                                <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">Süreçlerimiz</span>
                                <h2 className="text-4xl md:text-6xl font-bold leading-tight">Mükemmelliği Nasıl <span className="text-accent italic font-light">İnşa Ediyoruz?</span></h2>
                            </div>
                            <p className="text-gray-400 max-w-sm text-sm font-light leading-relaxed">
                                Her bir projemiz, ilk eskizden anahtar teslimine kadar uzman ekiplerimizce titizlikle takip edilir.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
                            {process && process.map((step, index) => (
                                <motion.div
                                    key={step.id || index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative bg-white/5 p-12 hover:bg-white/10 transition-all duration-500 border border-white/5"
                                >
                                    <span className="text-6xl font-black text-white/5 absolute top-8 right-8 group-hover:text-accent/10 transition-colors uppercase">0{index + 1}</span>
                                    <div className="text-accent mb-10 transform group-hover:scale-110 transition-transform duration-300">
                                        {getIcon(step.icon)}
                                    </div>
                                    <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                                    <p className="text-gray-400 text-xs font-light leading-relaxed">{step.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Projects Highlights (Testimonials modified to look like project quotes) */}
                <section className="py-40 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-20">
                            <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">Referanslar</span>
                            <h2 className="text-4xl md:text-5xl font-bold text-primary">Neden Bizi Seçiyorlar?</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {testimonials && testimonials.map((item, index) => (
                                <motion.div
                                    key={item.id || index}
                                    {...fadeInUp}
                                    transition={{ delay: index * 0.2 }}
                                    className="flex flex-col h-full bg-white p-12 border-t-4 border-accent shadow-sm"
                                >
                                    <Quote className="text-accent/20 mb-8" size={40} />
                                    <p className="text-gray-600 mb-10 flex-1 italic font-light leading-relaxed">"{item.text}"</p>
                                    <div className="flex items-center">
                                        <div className="w-10 h-px bg-accent mr-4"></div>
                                        <div>
                                            <h5 className="font-bold text-primary text-sm uppercase tracking-wider">{item.name}</h5>
                                            <p className="text-[10px] text-gray-400 uppercase tracking-widest">{item.role}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Newsletter/CTA - High End */}
                {cta && (
                    <section className="py-40 relative">
                        <div className="max-w-5xl mx-auto px-6 text-center">
                            <motion.div {...fadeInUp}>
                                <h2 className="text-4xl md:text-7xl font-extrabold text-primary mb-12 tracking-tighter">
                                    Hayalinizi <span className="text-accent">İnşa Edelim</span>
                                </h2>
                                <p className="text-gray-400 text-lg mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                                    Prestijli projelerimizde yerinizi almak veya özel projeniz için teklif almak için uzman ekibimizle görüşün.
                                </p>
                                <div className="flex flex-wrap justify-center gap-6">
                                    <Link to="/iletisim" className="bg-primary text-white py-6 px-12 rounded-sm font-bold tracking-[0.2em] text-xs hover:bg-primary-light transition-all shadow-xl">
                                        İLETİŞİME GEÇİN
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </section>
                )}

                <ProjectModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    project={selectedProject}
                />
            </div>
        </PageTransition>
    );
};

export default Home;
