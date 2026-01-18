<?php
require_once 'api/connect.php';

// Headless CMS Helper: Veritabanından dinamik içerik çeker
function get_content($db, $key, $default = "") {
    static $contents = null;
    if ($contents === null) {
        $stmt = $db->query("SELECT content_key, content_value FROM dynamic_content");
        $contents = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    }
    return $contents[$key] ?? $default;
}

function renderHeader($db, $pageTitle = "") {
    $settings = $db->query("SELECT * FROM settings WHERE id = 1")->fetch() ?: [
        'siteName' => 'MODERNA',
        'accentColor' => '#c2a16d',
        'primaryColor' => '#111827',
        'logoLight' => '',
        'logoDark' => ''
    ];
    $menu = $db->query("SELECT * FROM menu WHERE isActive = 1 ORDER BY order_num ASC")->fetchAll();
    ?>
    <!DOCTYPE html>
    <html lang="tr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title><?php echo $pageTitle ? $pageTitle . " - " : ""; ?><?php echo $settings['siteName']; ?></title>
        
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700;900&display=swap" rel="stylesheet">
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
            tailwind.config = {
                theme: {
                    extend: {
                        colors: {
                            primary: '<?php echo $settings['primaryColor'] ?: '#111827'; ?>',
                            'primary-dark': '#0a0f1a',
                            accent: '<?php echo $settings['accentColor'] ?: '#c2a16d'; ?>',
                        },
                        fontFamily: {
                            outfit: ['Outfit', 'sans-serif'],
                        }
                    }
                }
            }
        </script>
        
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
        <script src="https://unpkg.com/lucide@latest"></script>
        
        <style>
            :root {
                --accent-color: <?php echo $settings['accentColor'] ?: '#c2a16d'; ?>;
                --primary-color: <?php echo $settings['primaryColor'] ?: '#111827'; ?>;
            }
            .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); }
            ::-webkit-scrollbar { width: 8px; }
            ::-webkit-scrollbar-track { background: var(--primary-color); }
            ::-webkit-scrollbar-thumb { background: var(--accent-color); border-radius: 10px; }
            
            /* Lenis Smooth Scroll Fix */
            html.lenis { height: auto; }
            .lenis.lenis-smooth { scroll-behavior: auto; }
            .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
            .lenis.lenis-stopped { overflow: hidden; }
        </style>
    </head>
    <body class="bg-white font-outfit text-primary overflow-x-hidden">

    <!-- Premium Navbar -->
    <nav id="main-nav" class="fixed w-full z-50 transition-all duration-700 py-8 bg-transparent">
        <div id="nav-overlay" class="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent h-40 -z-10 transition-opacity duration-500"></div>
        <div class="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
            <div class="flex justify-between items-center">
                <a href="index.php" class="flex items-center space-x-4 group">
                    <div class="h-14 md:h-20 w-auto flex items-center overflow-hidden transition-all duration-500">
                        <?php if(!empty($settings['logoLight'])): ?>
                            <img src="<?php echo $settings['logoLight']; ?>" id="site-logo" class="h-full w-auto object-contain transition-all duration-500 scale-110" alt="Logo">
                        <?php else: ?>
                            <div id="logo-box" class="w-14 h-14 flex items-center justify-center border-2 border-accent bg-transparent text-white transition-all duration-500 rotate-45 group-hover:rotate-0">
                                <span class="font-black text-3xl -rotate-45 group-hover:rotate-0 transition-transform">M</span>
                            </div>
                        <?php endif; ?>
                    </div>
                    
                    <div class="flex flex-col">
                        <span id="logo-text" class="font-black text-2xl md:text-3xl tracking-tighter uppercase leading-none text-white transition-colors duration-500">
                            Moderna<span class="text-accent italic font-light lowercase">İnşaat</span>
                        </span>
                        <span id="logo-sub" class="text-[8px] tracking-[0.5em] uppercase font-bold mt-1 text-accent/80 transition-colors duration-500">
                            Premium Architectural Design
                        </span>
                    </div>
                </a>

                <div class="hidden lg:flex items-center space-x-12">
                    <?php foreach($menu as $item): ?>
                    <a href="<?php echo $item['link']; ?>" class="nav-link text-[11px] font-black uppercase tracking-[0.2em] transition-all relative group/link text-white hover:text-accent">
                        <?php echo $item['title']; ?>
                        <span class="absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-500 w-0 group-hover/link:w-full"></span>
                    </a>
                    <?php endforeach; ?>
                    <a href="iletisim.php" id="nav-cta" class="bg-white text-primary py-4 px-10 text-[10px] font-black tracking-[0.3em] uppercase hover:bg-accent hover:text-white transition-all shadow-2xl active:scale-95">İLETİŞİM</a>
                </div>
            </div>
        </div>
    </nav>

    <script>
        window.addEventListener('scroll', function() {
            const nav = document.getElementById('main-nav');
            const overlay = document.getElementById('nav-overlay');
            const logoText = document.getElementById('logo-text');
            const logoSub = document.getElementById('logo-sub');
            const navLinks = document.querySelectorAll('.nav-link');
            const navCta = document.getElementById('nav-cta');
            const siteLogo = document.getElementById('site-logo');
            
            if (window.scrollY > 100) {
                nav.classList.replace('py-8', 'py-4');
                nav.classList.add('bg-white', 'shadow-[0_10px_40px_rgba(0,0,0,0.05)]');
                overlay.style.opacity = '0';
                
                if (siteLogo) siteLogo.src = '<?php echo $settings['logoDark'] ?: $settings['logoLight']; ?>';

                logoText.classList.replace('text-white', 'text-primary');
                logoSub.classList.replace('text-accent/80', 'text-gray-400');
                navLinks.forEach(link => link.classList.replace('text-white', 'text-primary'));
                navCta.classList.replace('bg-white', 'bg-primary');
                navCta.classList.replace('text-primary', 'text-white');
            } else {
                nav.classList.replace('py-4', 'py-8');
                nav.classList.remove('bg-white', 'shadow-[0_10px_40px_rgba(0,0,0,0.05)]');
                overlay.style.opacity = '1';

                if (siteLogo) siteLogo.src = '<?php echo $settings['logoLight'] ?: $settings['logoDark']; ?>';

                logoText.classList.replace('text-primary', 'text-white');
                logoSub.classList.replace('text-gray-400', 'text-accent/80');
                navLinks.forEach(link => link.classList.replace('text-primary', 'text-white'));
                navCta.classList.replace('bg-primary', 'bg-white');
                navCta.classList.replace('text-white', 'text-primary');
            }
        });
    </script>
    <div class="content-wrapper">
    <?php
}

function renderFooter($db) {
    $settings = $db->query("SELECT * FROM settings WHERE id = 1")->fetch() ?: [
        'siteName' => 'MODERNA',
        'accentColor' => '#c2a16d',
        'primaryColor' => '#111827',
        'copyrightText' => '© 2024 Modernaİnşaat',
        'metaDescription' => '',
        'logoDark' => ''
    ];
    ?>
    </div> <!-- content-wrapper end -->
    
    <footer class="bg-primary text-white py-24">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
            <div class="col-span-2">
                <div class="flex items-center space-x-3 mb-8">
                    <?php if(!empty($settings['logoDark'])): ?>
                        <div class="h-12 w-auto">
                            <img src="<?php echo $settings['logoDark']; ?>" class="h-full w-auto object-contain" alt="<?php echo $settings['siteName']; ?>">
                        </div>
                    <?php endif; ?>
                    <h2 class="text-2xl font-black tracking-tighter italic"><?php echo strtoupper($settings['siteName']); ?><span class="text-accent italic font-light">İNŞAAT</span></h2>
                </div>
                <p class="text-gray-500 max-w-sm font-light leading-relaxed"><?php echo $settings['metaDescription']; ?></p>
            </div>
            <div>
                <h4 class="text-accent text-[10px] font-black tracking-[.3em] uppercase mb-8">İletişim</h4>
                <p class="text-gray-400 text-sm font-light mb-4"><?php echo $settings['address'] ?? ''; ?></p>
                <p class="text-gray-400 text-sm font-light mb-4"><?php echo $settings['phone'] ?? ''; ?></p>
                <p class="text-gray-400 text-sm font-light"><?php echo $settings['email'] ?? ''; ?></p>
            </div>
            <div>
                <h4 class="text-accent text-[10px] font-black tracking-[.3em] uppercase mb-8">Sosyal Medya</h4>
                <div class="flex space-x-6 text-gray-500">
                    <a href="#" class="hover:text-accent transition-colors"><i data-lucide="instagram"></i></a>
                    <a href="#" class="hover:text-accent transition-colors"><i data-lucide="linkedin"></i></a>
                    <a href="#" class="hover:text-accent transition-colors"><i data-lucide="facebook"></i></a>
                </div>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-6 mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 font-bold tracking-widest uppercase text-center md:text-left gap-4">
            <p><?php echo $settings['copyrightText']; ?></p>
        </div>
    </footer>

    <?php if(!empty($settings['whatsappNumber'])): ?>
    <!-- WhatsApp Floating Button -->
    <a href="https://wa.me/<?php echo $settings['whatsappNumber']; ?>" target="_blank" class="fixed bottom-8 right-8 z-[999] bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group" title="WhatsApp ile İletişime Geç">
        <i data-lucide="message-circle" class="w-8 h-8"></i>
        <span class="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold text-[11px] tracking-widest uppercase pl-0 group-hover:pl-4">WhatsApp Destek</span>
    </a>
    <?php endif; ?>

    <!-- Scripts -->
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="https://unpkg.com/@studio-freight/lenis@1.0.33/dist/lenis.min.js"></script>
    <script>
        // Init AOS
        AOS.init({ duration: 1000, once: true, easing: 'ease-out-quart' });
        
        // Init Lucide
        lucide.createIcons();
        
        // Init Lenis Smooth Scroll
        const lenis = new Lenis();
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    </script>
    </body></html>
    <?php
}
?>
