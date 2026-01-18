import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Ruler, Paintbrush, HardHat, ShieldCheck, TreePine, Map, House, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const Services = () => {
    const services = [
        {
            icon: <Building2 className="w-12 h-12" />,
            title: "Konut ve Lüks Rezidans",
            description: "Modern yaşamın gereksinimlerine uygun, estetik ve fonksiyonel yaşam alanları tasarlıyor ve inşa ediyoruz."
        },
        {
            icon: <Ruler className="w-12 h-12" />,
            title: "Mimari Tasarım ve Planlama",
            description: "Vizyonunuzu teknik mükemmellikle buluşturan, çevreye duyarlı ve yenilikçi projeler çiziyoruz."
        },
        {
            icon: <Paintbrush className="w-12 h-12" />,
            title: "İç Mimari ve Dekorasyon",
            description: "Mekanlara ruh katan, kişiselleştirilmiş ve konfor odaklı iç mekan çözümleri sunuyoruz."
        },
        {
            icon: <HardHat className="w-12 h-12" />,
            title: "Anahtar Teslim İnşaat",
            description: "Kaba inşaattan ince işçiliğe kadar tüm süreci titizlikle yönetiyor, hayallerinizi teslim ediyoruz."
        },
        {
            icon: <Map className="w-12 h-12" />,
            title: "Kentsel Dönüşüm",
            description: "Eski yapıları modern ve güvenli yaşam alanlarına dönüştürerek şehre değer katıyoruz."
        },
        {
            icon: <TreePine className="w-12 h-12" />,
            title: "Peyzaj ve Çevre Düzenleme",
            description: "Yapılarımızı doğayla bütünleştiren, sürdürülebilir ve estetik yeşil alanlar tasarlıyoruz."
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <PageTransition>
            <div className="bg-white font-outfit">
                {/* Header */}
                <section className="relative py-32 bg-primary overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                        <motion.span
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-accent font-bold tracking-[0.5em] uppercase text-xs mb-6 block"
                        >
                            UZMANLIK ALANLARIMIZ
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter"
                        >
                            Mimari Mükemmelliği <br /> <span className="text-accent italic font-light">Şekillendiriyoruz</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed"
                        >
                            Fikir aşamasından anahtar teslimine kadar, her detayda estetik ve güvenliği birleştiriyoruz.
                        </motion.p>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="py-40 max-w-7xl mx-auto px-6">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="group p-12 bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-500 border border-gray-100 rounded-2xl"
                            >
                                <div className="text-accent mb-8 group-hover:scale-110 transition-transform duration-500">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-black text-primary mb-4 group-hover:text-accent transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 font-light leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* Assurance Section */}
                <section className="py-32 bg-gray-50 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                            <div className="flex items-start space-x-6">
                                <ShieldCheck className="w-10 h-10 text-accent flex-shrink-0" />
                                <div>
                                    <h4 className="text-xl font-bold text-primary mb-2">Güven İlkesi</h4>
                                    <p className="text-sm text-gray-500 font-light">Tüm projelerimizde deprem yönetmeliğine uygun, en üst düzey mühendislik standartlarını uyguluyoruz.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6">
                                <Clock className="w-10 h-10 text-accent flex-shrink-0" />
                                <div>
                                    <h4 className="text-xl font-bold text-primary mb-2">Zamanında Teslim</h4>
                                    <p className="text-sm text-gray-500 font-light">Planlanan takvime sadık kalarak, projelerinizi vaat ettiğimiz sürede anahtar teslim ediyoruz.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6">
                                <House className="w-10 h-10 text-accent flex-shrink-0" />
                                <div>
                                    <h4 className="text-xl font-bold text-primary mb-2">Yaşam Odaklılık</h4>
                                    <p className="text-sm text-gray-500 font-light">Sadece bina değil, içerisinde huzurla yaşayacağınız gerçek birer yuva inşa ediyoruz.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-40 bg-white">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-3xl md:text-5xl font-black text-primary mb-12 tracking-tight">
                            Özel Projeniz İçin <span className="text-accent">Teklif Alın</span>
                        </h2>
                        <p className="text-gray-500 mb-16 text-lg font-light leading-relaxed">
                            Arsanız mı var? Yoksa hayalinizdeki villayı mı inşa etmek istiyorsunuz? Profesyonel ekibimizle hemen tanışın.
                        </p>
                        <Link to="/iletisim" className="inline-block bg-primary text-white px-12 py-5 rounded-full font-bold tracking-[0.2em] text-xs hover:bg-primary-light transition-all shadow-xl shadow-primary/20">
                            BİZİMLE İLETİŞİME GEÇİN
                        </Link>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Services;
