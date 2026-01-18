import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useSite } from '../context/SiteContext';
import ProjectModal from '../components/ProjectModal';

const Products = () => {
    const { products, loading } = useSite();
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleProjectClick = (project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    if (loading) return <div className="min-h-screen bg-white" />;

    return (
        <PageTransition>
            <div className="min-h-screen bg-white font-outfit pt-20">
                <div className="bg-primary py-32 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className="relative z-10 max-w-4xl mx-auto px-6">
                        <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">PROJELERİMİZ</span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter">Modern Yaşamın <br /><span className="italic font-light text-accent">İmzası</span></h1>
                        <p className="text-gray-400 font-light text-lg">Estetik ve mühendisliği buluşturan prestijli portfolyomuz.</p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 py-32">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                        {products && products.length > 0 ? (
                            products.map((product) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="group cursor-pointer"
                                    onClick={() => handleProjectClick(product)}
                                >
                                    <div className="aspect-square bg-gray-100 relative overflow-hidden mb-8 shadow-2xl">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                                                <Building size={64} strokeWidth={1} />
                                            </div>
                                        )}
                                        <div className="absolute top-6 left-6 z-20">
                                            <span className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-2xl ${product.status === 'Tamamlandı' ? 'bg-green-500 text-white' :
                                                product.status === 'Devam Ediyor' ? 'bg-blue-600 text-white' :
                                                    'bg-accent text-primary'
                                                }`}>
                                                {product.status || 'Aktif Proje'}
                                            </span>
                                        </div>
                                        <div className="absolute bottom-6 left-6 z-20 overflow-hidden">
                                            <span className="inline-block bg-white/90 backdrop-blur-md text-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-widest transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                                {product.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-3xl font-black text-primary group-hover:text-accent transition-colors">{product.name}</h3>

                                        <div className="flex items-center space-x-6">
                                            <div className="flex items-center text-gray-400 text-xs font-bold uppercase tracking-widest">
                                                <span className="text-accent mr-2">●</span> {product.location || 'İSTANBUL'}
                                            </div>
                                            <div className="flex items-center text-gray-400 text-xs font-bold uppercase tracking-widest">
                                                <span className="text-accent mr-2">●</span> {product.area || 'MODERN YAŞAM'}
                                            </div>
                                        </div>

                                        <p className="text-gray-500 text-sm font-light leading-relaxed line-clamp-2">{product.desc || product.description}</p>

                                        <div className="pt-4 flex items-center justify-between border-t border-gray-100">
                                            <div className="flex items-center space-x-4 text-[10px] font-black tracking-widest uppercase text-primary opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                                                <span>PROJE DETAYI</span>
                                                <div className="w-12 h-px bg-primary group-hover:w-20 transition-all duration-500"></div>
                                            </div>
                                            <Building className="text-accent group-hover:scale-110 transition-transform duration-500" size={20} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-40 text-center">
                                <Building size={64} className="mx-auto text-gray-100 mb-8" />
                                <h2 className="text-2xl font-black text-primary uppercase tracking-widest">Henüz Proje Kaydı Yok</h2>
                                <p className="text-gray-400 font-light mt-4">Projelerinizi admin paneli üzerinden eklemeye hemen başlayabilirsiniz.</p>
                            </div>
                        )}
                    </div>
                </div>

                <ProjectModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    project={selectedProject}
                />
            </div>
        </PageTransition>
    );
};

export default Products;
