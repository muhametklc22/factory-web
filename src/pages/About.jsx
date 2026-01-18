import React from 'react';
import { ShieldCheck, Target, TrendingUp, History, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const About = () => {
    return (
        <PageTransition>
            <div className="bg-white min-h-screen">
                <div className="bg-primary py-20 text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Hakkımızda</h1>
                    <p className="text-xl text-gray-300">Güçlü Tarihçe, Parlak Gelecek</p>
                </div>

                {/* Mission / Vision */}
                <section className="py-20 max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-10">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100"
                        >
                            <Target className="h-12 w-12 text-accent mb-4" />
                            <h2 className="text-2xl font-bold text-primary mb-3">Misyonumuz</h2>
                            <p className="text-gray-600">
                                En yüksek kalite standartlarında üretim yaparak, endüstrinin ihtiyaçlarına sürdürülebilir ve yenilikçi çözümler sunmak.
                            </p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100"
                        >
                            <TrendingUp className="h-12 w-12 text-accent mb-4" />
                            <h2 className="text-2xl font-bold text-primary mb-3">Vizyonumuz</h2>
                            <p className="text-gray-600">
                                Global pazarda teknolojik liderliği elde ederek, geleceğin üretim standartlarını belirleyen bir marka olmak.
                            </p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100"
                        >
                            <ShieldCheck className="h-12 w-12 text-accent mb-4" />
                            <h2 className="text-2xl font-bold text-primary mb-3">Değerlerimiz</h2>
                            <p className="text-gray-600">
                                Mükemmeliyetçilik, güvenilirlik, inovasyon ve çevreye duyarlılık temel değerlerimizdir.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* History Section */}
                <section className="py-16 bg-gray-50">
                    <div className="max-w-4xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-primary text-center mb-12">Tarihçemiz</h2>
                        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-accent text-primary-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <span className="font-bold text-xs">1980</span>
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded border border-gray-200 shadow-sm">
                                    <h3 className="font-bold text-lg text-primary mb-1">Kuruluş</h3>
                                    <p className="text-gray-600">İlk atölyemiz 200m² alanda faaliyete başladı.</p>
                                </div>
                            </div>
                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-secondary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <span className="font-bold text-xs">2005</span>
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded border border-gray-200 shadow-sm">
                                    <h3 className="font-bold text-lg text-primary mb-1">Yeni Fabrika</h3>
                                    <p className="text-gray-600">5000m² kapalı alana sahip yeni modern tesisimize geçiş yaptık.</p>
                                </div>
                            </div>
                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <span className="font-bold text-xs">2024</span>
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded border border-gray-200 shadow-sm">
                                    <h3 className="font-bold text-lg text-primary mb-1">Global Vizyon</h3>
                                    <p className="text-gray-600">25 ülkeye ihracat ve Endüstri 4.0 dönüşümü.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default About;
