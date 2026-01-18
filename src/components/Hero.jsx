import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, PlayCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const Hero = () => {
    const ref = useRef(null);
    const { hero, loading } = useSite();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacityBg = useTransform(scrollYProgress, [0, 1], [1, 0]);
    const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    // Use first active hero item or fallback
    const heroData = hero && hero.length > 0 ? hero[0] : null;

    if (loading) return null; // Or skeleton

    return (
        <div ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-primary-dark">
            {/* Parallax Background */}
            <motion.div
                style={{ y: yBg, opacity: opacityBg }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/40 via-primary-dark/20 to-primary-dark/90 z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 via-transparent to-primary-dark/80 z-10" />
                {heroData?.image ? (
                    <img
                        src={heroData.image}
                        alt="Hero Background"
                        className="w-full h-full object-cover scale-110"
                    />
                ) : (
                    <img
                        src="/images/hero-bg.png"
                        alt="Modern Factory Interior"
                        className="w-full h-full object-cover scale-110"
                    />
                )}
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ y: yText }}
                className="relative z-20 text-center px-4 max-w-6xl mx-auto"
            >
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="inline-flex items-center space-x-2 border border-accent/30 bg-accent/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                        <span className="text-accent text-sm font-medium tracking-widest uppercase">
                            {heroData?.tag || 'Endüstriyel Mükemmellik'}
                        </span>
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight tracking-tight">
                        {heroData?.title ? (
                            <>
                                {heroData.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-yellow-200 to-accent animate-gradient-x bg-300%">{heroData.title.split(' ').slice(1).join(' ')}</span>
                            </>
                        ) : (
                            <>Geleceği <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-yellow-200 to-accent animate-gradient-x bg-300%">Şekillendiriyoruz</span></>
                        )}
                    </h1>

                    <p className="text-gray-300 text-lg md:text-2xl max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                        {heroData?.description || '40 yıllık tecrübemiz ve son teknoloji üretim hatlarımızla, sanayinin ihtiyaçlarına yenilikçi çözümler sunuyoruz.'}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative bg-accent text-primary-dark font-bold py-5 px-10 rounded overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-shadow duration-300"
                        >
                            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
                            <span className="relative flex items-center">
                                {heroData?.buttonText || 'Üretim Hattımızı Keşfedin'}
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-3 text-white border border-white/30 bg-white/5 backdrop-blur-sm hover:bg-white/10 font-medium py-5 px-10 rounded transition-all duration-300"
                        >
                            <PlayCircle className="h-5 w-5 text-accent" />
                            <span>Tanıtım Filmi</span>
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/30 z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="flex flex-col items-center space-y-2">
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Kaydır</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"></div>
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
