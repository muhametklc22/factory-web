import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { HelmetProvider } from 'react-helmet-async';

const SiteContext = createContext();

export const SiteProvider = ({ children }) => {
    const [settings, setSettings] = useState(null);
    const [menu, setMenu] = useState([]);
    const [hero, setHero] = useState([]);
    const [stats, setStats] = useState([]);
    const [about, setAbout] = useState(null);
    const [process, setProcess] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [cta, setCta] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [
                    settingsRes,
                    menuRes,
                    heroRes,
                    statsRes,
                    aboutRes,
                    processRes,
                    testimonialsRes,
                    ctaRes,
                    productsRes
                ] = await Promise.all([
                    axios.get('http://localhost:3000/settings'),
                    axios.get('http://localhost:3000/menu'),
                    axios.get('http://localhost:3000/hero'),
                    axios.get('http://localhost:3000/stats'),
                    axios.get('http://localhost:3000/aboutSection'),
                    axios.get('http://localhost:3000/process'),
                    axios.get('http://localhost:3000/testimonials'),
                    axios.get('http://localhost:3000/cta'),
                    axios.get('http://localhost:3000/products')
                ]);

                setSettings(settingsRes.data);
                setMenu(menuRes.data.sort((a, b) => a.order - b.order));
                setHero(heroRes.data.sort((a, b) => a.order - b.order));
                setStats(statsRes.data);
                setAbout(aboutRes.data);
                setProcess(processRes.data.sort((a, b) => a.order - b.order));
                setTestimonials(testimonialsRes.data.sort((a, b) => a.order - b.order));
                setCta(ctaRes.data);
                setProducts(productsRes.data);

                // Apply Dynamic Branding Colors
                if (settingsRes.data.branding) {
                    const { primary, accent } = settingsRes.data.branding;
                    const root = document.documentElement;
                    if (primary) root.style.setProperty('--color-primary', primary);
                    if (accent) root.style.setProperty('--color-accent', accent);

                    // Add subtle variations for light/dark if needed, or stick to simple for now
                    // You could add logic here to generate lighter/darker shades if required
                }
            } catch (error) {
                console.error("CMS Data Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const value = {
        settings,
        menu,
        hero,
        stats,
        about,
        process,
        testimonials,
        cta,
        products,
        loading
    };

    return (
        <SiteContext.Provider value={value}>
            <HelmetProvider>
                {children}
            </HelmetProvider>
        </SiteContext.Provider>
    );
};

export const useSite = () => {
    const context = useContext(SiteContext);
    if (!context) {
        throw new Error('useSite must be used within a SiteProvider');
    }
    return context;
};
