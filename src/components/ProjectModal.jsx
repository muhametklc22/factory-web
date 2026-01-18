import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Maximize, Clock, Building } from 'lucide-react';

const ProjectModal = ({ isOpen, onClose, project }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-primary/95 backdrop-blur-2xl"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl font-outfit"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 z-50 p-2.5 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-300 backdrop-blur-md"
                        >
                            <X size={20} />
                        </button>

                        <div className="grid grid-cols-1 lg:grid-cols-12">
                            {/* Image Section */}
                            <div className="relative h-[300px] lg:h-auto lg:col-span-5 overflow-hidden bg-gray-100 border-r border-gray-50">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-200">
                                        <Building size={60} strokeWidth={1} />
                                    </div>
                                )}

                                <div className="absolute top-6 left-6">
                                    <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] shadow-lg rounded-lg ${project.status === 'Tamamlandı' ? 'bg-green-500 text-white' :
                                        project.status === 'Devam Ediyor' ? 'bg-blue-600 text-white' :
                                            'bg-accent text-primary'
                                        }`}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>

                            {/* Details Section */}
                            <div className="p-8 lg:p-12 lg:col-span-7 flex flex-col justify-center">
                                <span className="text-accent font-black tracking-[0.3em] uppercase text-[9px] mb-3 block">PROJE DETAYI</span>
                                <h2 className="text-3xl md:text-4xl font-black text-primary mb-6 tracking-tighter leading-tight">{project.name}</h2>

                                {/* Technical Specs Grid */}
                                <div className="grid grid-cols-2 gap-3 mb-8">
                                    <div className="bg-gray-50/50 p-4 rounded-2xl flex items-center space-x-3 border border-gray-100">
                                        <div className="p-2 bg-white shadow-sm rounded-lg text-accent">
                                            <MapPin size={16} />
                                        </div>
                                        <div>
                                            <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest block">Konum</span>
                                            <span className="text-xs font-bold text-primary uppercase">{project.location || 'İstanbul'}</span>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/50 p-4 rounded-2xl flex items-center space-x-3 border border-gray-100">
                                        <div className="p-2 bg-white shadow-sm rounded-lg text-accent">
                                            <Maximize size={16} />
                                        </div>
                                        <div>
                                            <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest block">M² Alan</span>
                                            <span className="text-xs font-bold text-primary uppercase">{project.area || '-'}</span>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/50 p-4 rounded-2xl flex items-center space-x-3 border border-gray-100">
                                        <div className="p-2 bg-white shadow-sm rounded-lg text-accent">
                                            <Building size={16} />
                                        </div>
                                        <div>
                                            <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest block">Tip</span>
                                            <span className="text-xs font-bold text-primary uppercase truncate max-w-[100px]">{project.category}</span>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/50 p-4 rounded-2xl flex items-center space-x-3 border border-gray-100">
                                        <div className="p-2 bg-white shadow-sm rounded-lg text-accent">
                                            <Clock size={16} />
                                        </div>
                                        <div>
                                            <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest block">Durum</span>
                                            <span className="text-xs font-bold text-primary uppercase">{project.status}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-widest border-b border-gray-50 pb-2">Açıklama</h4>
                                    <p className="text-gray-500 font-medium text-sm leading-relaxed italic">
                                        "{project.desc}"
                                    </p>
                                </div>

                                <div className="mt-8">
                                    <a
                                        href="/iletisim"
                                        className="inline-block w-full bg-primary text-white py-4 rounded-xl font-bold text-[9px] tracking-[0.15em] uppercase text-center hover:bg-accent hover:text-primary transition-all duration-500 shadow-xl shadow-primary/10"
                                    >
                                        BİLGİ ALIN
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
