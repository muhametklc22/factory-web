import React from 'react';
import { ShieldCheck, Target, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { useSite } from '../context/SiteContext';

const About = () => {
    const { about, loading } = useSite();

    if (loading) return <div className="min-h-screen bg-white" />;

    return (
        <PageTransition>
            <div className="bg-white min-h-screen font-outfit pt-20">
                <div className="bg-primary py-32 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className="relative z-10 max-w-4xl mx-auto px-6">
                        <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">KİMLİĞİMİZ</span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter">Geleceği <br /><span className="italic font-light text-accent">Tasarlıyoruz</span></h1>
                        <p className="text-gray-400 font-light text-lg">Modernaİnşaat, modern mimarinin ve sağlam mühendisliğin buluşma noktasıdır.</p>
                    </div>
                </div>

                {/* Mission / Vision - Luxury Card Style */}
                <section className="py-40 max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-16">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-12 border-t-8 border-primary shadow-2xl group transition-all duration-500"
                        >
                            <Target className="h-10 w-10 text-accent mb-8 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-primary mb-6 uppercase tracking-widest">Misyonumuz</h2>
                            <p className="text-gray-500 font-light leading-relaxed">
                                Yaşam alanlarını sadece binalar olarak değil, gelecek nesillere miras kalacak birer sanat eseri ve güvenli liman olarak inşa etmek.
                            </p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-12 border-t-8 border-accent shadow-2xl group transition-all duration-500"
                        >
                            <TrendingUp className="h-10 w-10 text-primary mb-8 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-primary mb-6 uppercase tracking-widest">Vizyonumuz</h2>
                            <p className="text-gray-500 font-light leading-relaxed">
                                Modern mimari trendlerini belirleyen, sürdürülebilir and teknoloji ile bütünleşmiş projelerle dünya çapında bir referans noktası olmak.
                            </p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-12 border-t-8 border-primary shadow-2xl group transition-all duration-500"
                        >
                            <ShieldCheck className="h-10 w-10 text-accent mb-8 group-hover:scale-110 transition-transform" />
                            <h2 className="text-2xl font-bold text-primary mb-6 uppercase tracking-widest">Değerlerimiz</h2>
                            <p className="text-gray-500 font-light leading-relaxed">
                                Her milimetrede mükemmellik, koşulsuz güven, çevreye saygı and insan odaklı tasarım felsefesi ile değer katıyoruz.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* History Section - Minimal Timeline */}
                <section className="py-40 bg-gray-50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -mr-32 -mt-32" />
                    <div className="max-w-4xl mx-auto px-6 relative z-10">
                        <div className="text-center mb-24">
                            <span className="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">KİLOMETRE TAŞLARI</span>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tighter">Serüvenimiz</h2>
                        </div>

                        <div className="space-y-16 relative before:absolute before:inset-0 before:left-0 md:before:left-1/2 before:-translate-x-px before:h-full before:w-px before:bg-primary/10">
                            {[
                                { year: '2008', title: 'İmza Atıldı', desc: 'İstanbul merkezli butik bir mimarlık ofisi olarak yolculuğumuza başladık.' },
                                { year: '2015', title: 'Genişleyen Vizyon', desc: 'İlk büyük çaplı konut projemiz ile sektörde "Kalite ve Estetik" ödülüne layık görüldük.' },
                                { year: '2024', title: 'Moderna Çağı', desc: 'Uluslararası standartlarda, sürdürülebilir and akıllı projelerle geleceği inşa ediyoruz.' }
                            ].map((milestone, idx) => (
                                <div key={idx} className={`relative flex items-center justify-between md:justify-normal group ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className="flex items-center justify-center w-4 h-4 rounded-full bg-accent border-4 border-white shadow-xl z-10 absolute left-0 md:left-1/2 -translate-x-1/2" />
                                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-4rem)] bg-white p-12 shadow-sm hover:shadow-xl transition-all duration-500 border-l-4 border-accent">
                                        <span className="text-4xl font-black text-primary/5 block mb-4 group-hover:text-accent/10 transition-colors">{milestone.year}</span>
                                        <h3 className="font-bold text-xl text-primary mb-4 tracking-wide uppercase">{milestone.title}</h3>
                                        <p className="text-gray-500 font-light leading-relaxed text-sm">{milestone.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default About;
