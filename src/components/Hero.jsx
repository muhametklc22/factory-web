import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

const Hero = () => {
    const ref = useRef(null);
    const { hero, loading } = useSite();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacityBg = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
    const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    const heroData = hero && hero.length > 0 ? hero[0] : null;

    if (loading) return null;

    return (
        <div ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-primary font-outfit">
            {/* Background Layer */}
            <motion.div
                style={{ y: yBg, opacity: opacityBg }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-grid-pattern opacity-10 z-[5]" />
                {heroData?.image ? (
                    <img
                        src={heroData.image}
                        alt="Architecture"
                        className="w-full h-full object-cover scale-105"
                    />
                ) : (
                    <div className="w-full h-full bg-slate-800" />
                )}
            </motion.div>

            {/* Main Content */}
            <motion.div
                style={{ y: yText }}
                className="relative z-20 container mx-auto px-6 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                >
                    <motion.span
                        initial={{ opacity: 0, letterSpacing: "0.2em" }}
                        animate={{ opacity: 1, letterSpacing: "0.5em" }}
                        transition={{ duration: 1 }}
                        className="block text-accent font-light uppercase text-xs md:text-sm mb-6"
                    >
                        {heroData?.subtitle || 'Lüks Yaşamın Mimarı'}
                    </motion.span>

                    <h1 className="text-5xl md:text-8xl font-extrabold text-white mb-8 leading-[1.1] tracking-tighter">
                        {heroData?.title ? (
                            <>
                                {heroData.title.split(' ').slice(0, -1).join(' ')} <br className="hidden md:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#e5c78b] to-accent italic font-light">
                                    {heroData.title.split(' ').slice(-1)}
                                </span>
                            </>
                        ) : (
                            <>Geleceğin <span className="italic font-light text-accent">Yapıları</span></>
                        )}
                    </h1>

                    <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-extralight leading-relaxed tracking-wide">
                        {heroData?.description || 'Modern tasarımı mühendislik mükemmelliğiyle birleştirerek kalıcı eserler inşa ediyoruz.'}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/projeler">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-accent text-primary-dark font-bold py-5 px-10 rounded-full flex items-center shadow-2xl transition-all duration-300"
                            >
                                <span>{heroData?.buttonText || 'Projelerimizi Keşfedin'}</span>
                                <ArrowRight className="ml-3 h-5 w-5" />
                            </motion.button>
                        </Link>

                        <Link to="/projeler">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="text-white border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 py-5 px-10 rounded-full transition-all duration-300"
                            >
                                Katalog İndir
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 flex flex-col items-center gap-4 text-white/40">
                <div className="w-[1px] h-16 bg-gradient-to-b from-accent to-transparent"></div>
            </div>
        </div>
    );
};

export default Hero;
