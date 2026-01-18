import React from 'react';
import { motion } from 'framer-motion';
import { Cog } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const products = [
    { id: 1, name: 'CNC İşleme Merkezi', category: 'Otomasyon', desc: 'Yüksek hassasiyetli parça üretimi.' },
    { id: 2, name: 'Robotik Kol Sistemleri', category: 'Robotik', desc: 'Montaj hattı için esnek çözümler.' },
    { id: 3, name: 'Hidrolik Presler', category: 'Makine', desc: 'Ağır sanayi için güçlendirilmiş yapı.' },
    { id: 4, name: 'Konveyör Bantlar', category: 'Lojistik', desc: 'Modüler ve dayanıklı taşıma sistemleri.' },
    { id: 5, name: 'Endüstriyel Sensörler', category: 'Elektronik', desc: 'IoT uyumlu akıllı sensör ağları.' },
    { id: 6, name: 'Lazer Kesim Ünitesi', category: 'Kesim', desc: 'Hızlı ve pürüzsüz metal kesimi.' },
];

const Products = () => {
    return (
        <PageTransition>
            <div className="min-h-screen bg-gray-50">
                <div className="bg-primary py-20 text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Ürünlerimiz</h1>
                    <p className="text-xl text-gray-300">Endüstriyel Çözüm Ortaklarınız</p>
                </div>

                <div className="max-w-7xl mx-auto px-4 py-20">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-primary mb-4">Üretim Hattımız</h1>
                        <p className="text-gray-600">Yüksek teknoloji ile donatılmış üretim parkurumuz.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product) => (
                            <motion.div
                                key={product.id}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-lg shadow-lg overflow-hidden group"
                            >
                                <div className="h-48 bg-gray-200 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300"></div>
                                    <div className="flex items-center justify-center h-full text-gray-500">
                                        <Cog className="w-12 h-12" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-accent uppercase tracking-wider">{product.category}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-primary mb-2">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{product.desc}</p>
                                    <button className="w-full border border-primary text-primary hover:bg-primary hover:text-white font-bold py-2 rounded transition-colors duration-300">
                                        İncele
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Products;
