<?php
require_once 'api/connect.php';
require_once 'functions.php';

// Verileri Çek
$settings = $db->query("SELECT * FROM settings WHERE id = 1")->fetch();
$hero = $db->query("SELECT * FROM hero ORDER BY order_num ASC LIMIT 1")->fetch() ?: [];
$stats = $db->query("SELECT * FROM stats ORDER BY order_num ASC")->fetchAll() ?: [];
$about = $db->query("SELECT * FROM about_section WHERE id = 1")->fetch() ?: [];
$products = $db->query("SELECT * FROM products ORDER BY id DESC LIMIT 4")->fetchAll() ?: [];
$testimonials = $db->query("SELECT * FROM testimonials ORDER BY id DESC LIMIT 3")->fetchAll() ?: [];
$cta = $db->query("SELECT * FROM cta WHERE id = 1")->fetch() ?: [];

// Headless CMS: Veritabanından dinamik verileri çek
$services = $db->query("SELECT * FROM services WHERE isActive = 1 ORDER BY order_num ASC")->fetchAll();
$process = $db->query("SELECT * FROM processes ORDER BY order_num ASC")->fetchAll();

renderHeader($db);
?>

<!-- Hero Section -->
<section class="relative h-screen flex items-center overflow-hidden bg-primary">
    <div class="absolute inset-0 z-0">
        <img src="<?php echo !empty($hero['image']) ? $hero['image'] : 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070'; ?>" class="w-full h-full object-cover opacity-50" alt="Hero">
        <div class="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent"></div>
    </div>
    
    <div class="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div class="max-w-3xl" data-aos="fade-right" data-aos-duration="1500">
            <span class="text-accent font-medium tracking-[1em] uppercase text-xs mb-8 block"><?php echo !empty($hero['subtitle']) ? $hero['subtitle'] : 'MODERN MİMARİ'; ?></span>
            <h1 class="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-10">
                <?php echo !empty($hero['title']) ? $hero['title'] : 'Geleceğin Yaşam Alanlarını İnşa Ediyoruz'; ?>
            </h1>
            <p class="text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-xl">
                <?php echo !empty($hero['description']) ? $hero['description'] : 'Modernaİnşaat, estetik ve fonksiyonelliği bir araya getiren prestijli projeler üretir.'; ?>
            </p>
            <div class="flex items-center space-x-8">
                <a href="<?php echo $hero['buttonLink'] ?? 'projeler.php'; ?>" class="bg-accent text-primary p-6 px-12 text-[10px] font-black tracking-[0.3em] uppercase hover:bg-white transition-all shadow-2xl">
                    <?php echo $hero['buttonText'] ?? 'PROJELERİMİZİ KEŞFEDİN'; ?>
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Stats Section -->
<section class="relative z-20 -mt-20 px-6">
    <div class="max-w-6xl mx-auto">
        <div class="bg-primary text-white p-12 md:p-16 grid grid-cols-1 md:grid-cols-4 gap-12 border-b-8 border-accent" data-aos="zoom-in" data-aos-duration="1000">
            <?php if (!empty($stats)): foreach($stats as $stat): ?>
            <div class="flex flex-col items-center md:items-start border-l border-white/10 pl-8 first:border-0">
                <span class="text-accent mb-4 block"><i data-lucide="<?php echo strtolower($stat['icon'] ?? 'award'); ?>" class="w-6 h-6 text-accent"></i></span>
                <h3 class="text-4xl font-extralight mb-1"><?php echo $stat['number'] ?? '0'; ?></h3>
                <p class="text-gray-400 text-[10px] uppercase tracking-[0.3em] font-medium"><?php echo $stat['label'] ?? ''; ?></p>
            </div>
            <?php endforeach; endif; ?>
        </div>
    </div>
</section>

<!-- Services Preview -->
<section class="py-40 bg-gray-50/50">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-24">
            <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'home_services_subtitle', 'UZMANLIK ALANLARIMIZ'); ?></span>
            <h2 class="text-4xl md:text-6xl font-extrabold text-primary tracking-tighter" data-aos="fade-up"><?php echo get_content($db, 'home_services_title', 'Mimari <span class="italic font-light text-accent">Mükemmelik</span>'); ?></h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-1px bg-gray-200 border border-gray-200" data-aos="fade-up">
            <?php foreach($services as $s): ?>
            <div class="bg-white p-16 hover:bg-primary hover:text-white transition-all duration-700 group">
                <div class="text-accent mb-10 group-hover:scale-110 transition-transform duration-500">
                    <i data-lucide="<?php echo $s['icon']; ?>" class="w-8 h-8"></i>
                </div>
                <h3 class="text-2xl font-bold mb-6 tracking-tight uppercase"><?php echo $s['title']; ?></h3>
                <p class="text-gray-400 font-light leading-relaxed mb-10 group-hover:text-gray-300 transition-colors uppercase text-xs tracking-wider"><?php echo $s['description']; ?></p>
                <a href="hizmetler.php" class="inline-flex items-center text-[10px] font-black tracking-widest uppercase border-b border-accent pb-2">DETAYLARI GÖR</a>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- About Section -->
<?php if(!empty($about)): ?>
<section class="py-40 max-w-7xl mx-auto px-6 overflow-hidden">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div class="relative" data-aos="fade-right">
            <div class="aspect-[4/5] bg-gray-100 rounded-sm overflow-hidden shadow-2xl">
                <img src="<?php echo !empty($about['image']) ? $about['image'] : 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070'; ?>" class="w-full h-full object-cover hover:scale-105 transition-transform duration-1000">
            </div>
            <div class="absolute -bottom-10 -right-10 w-64 h-64 bg-accent p-12 text-primary hidden md:flex flex-col justify-end shadow-2xl">
                <h4 class="text-4xl font-bold mb-2"><?php echo $about['cardTitle'] ?? '15'; ?></h4>
                <p class="text-[10px] uppercase tracking-widest font-bold"><?php echo $about['cardSubtitle'] ?? 'Yıllık Tecrübe'; ?></p>
            </div>
        </div>
        
        <div data-aos="fade-left">
            <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo $about['badge'] ?? 'Hakkımızda'; ?></span>
            <h2 class="text-4xl md:text-6xl font-extrabold text-primary mb-10 leading-tight"><?php echo $about['title'] ?? ''; ?></h2>
            <p class="text-gray-500 leading-relaxed mb-12 text-lg font-light"><?php echo $about['description'] ?? ''; ?></p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div class="border-l-2 border-accent pl-6">
                    <h5 class="font-bold text-primary mb-2">Modern Mimari</h5>
                    <p class="text-xs text-gray-400 font-light">Sınırları zorlayan estetik ve fonksiyonel tasarımlar.</p>
                </div>
                <div class="border-l-2 border-accent pl-6">
                    <h5 class="font-bold text-primary mb-2">Güvenli Yapı</h5>
                    <p class="text-xs text-gray-400 font-light">En yüksek mühendislik standartlarında üretim.</p>
                </div>
            </div>

            <a href="hakkimizda.php" class="inline-flex items-center space-x-4 group text-primary font-bold tracking-widest text-xs">
                <span>HİKAYEMİZİ KEŞFEDİN</span>
                <span class="w-12 h-px bg-primary group-hover:w-16 transition-all duration-300"></span>
            </a>
        </div>
    </div>
</section>
<?php endif; ?>

<!-- Portfolio -->
<section class="py-40 bg-white">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
        <div data-aos="fade-right">
            <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'home_portfolio_subtitle', 'PORTFOLYO'); ?></span>
            <h2 class="text-4xl md:text-5xl font-extrabold text-primary tracking-tighter"><?php echo get_content($db, 'home_portfolio_title', 'Tamamlanmış <br /><span class="italic font-light text-accent">İmza Projeler</span>'); ?></h2>
        </div>
        <a href="projeler.php" class="text-[10px] font-bold tracking-[0.3em] uppercase text-primary border-b-2 border-accent pb-2 hover:text-accent transition-colors" data-aos="fade-left">TÜM PROJELERİ GÖRÜN</a>
    </div>
    
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
        <?php if(!empty($products)): foreach($products as $p): ?>
        <div class="group cursor-pointer" data-aos="fade-up">
            <div class="aspect-[16/10] bg-gray-100 relative overflow-hidden mb-8 shadow-2xl">
                <img src="<?php echo $p['image'] ?? ''; ?>" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                
                <div class="absolute top-6 left-6 z-20 flex items-center space-x-2">
                    <span class="px-4 py-1.5 text-[9px] font-black uppercase tracking-widest shadow-2xl flex items-center <?php echo $p['status'] == 'Tamamlandı' ? 'bg-green-500 text-white' : ($p['status'] == 'Devam Ediyor' ? 'bg-blue-600 text-white' : 'bg-accent text-primary'); ?>">
                        <?php if($p['status'] == 'Devam Ediyor'): ?>
                            <span class="relative flex h-2 w-2 mr-2">
                                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-100"></span>
                            </span>
                        <?php endif; ?>
                        <?php echo $p['status'] ?? ''; ?>
                    </span>
                </div>
                
                <div class="absolute bottom-6 right-6 z-20">
                    <span class="bg-white/95 backdrop-blur-md px-4 py-2 text-[9px] font-black text-primary tracking-widest uppercase rounded-sm border border-gray-100 italic">
                        <?php echo $p['category'] ?? 'Mimari'; ?>
                    </span>
                </div>

                <div class="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <div class="w-16 h-16 border border-white/30 rounded-full flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500 text-white">
                        <i data-lucide="plus"></i>
                    </div>
                </div>
            </div>
            
            <div class="relative">
                <h3 class="text-2xl font-black text-primary mb-2 group-hover:text-accent transition-colors tracking-tighter uppercase"><?php echo $p['name'] ?? ''; ?></h3>
                
                <div class="flex items-center space-x-6 mb-6">
                    <div class="flex flex-col">
                        <span class="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-1">Konum</span>
                        <span class="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center">
                            <span class="w-1 h-1 bg-accent rounded-full mr-2"></span>
                            <?php echo $p['location'] ?? 'İstanbul'; ?>
                        </span>
                    </div>
                    <div class="flex flex-col border-l border-gray-100 pl-6">
                        <span class="text-[8px] text-gray-400 font-black uppercase tracking-widest mb-1">Özellik</span>
                        <span class="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center">
                            <span class="w-1 h-1 bg-accent rounded-full mr-2"></span>
                            <?php echo $p['area'] ?? 'Modern Mimari'; ?>
                        </span>
                    </div>
                </div>

                <p class="text-gray-500 font-light text-sm line-clamp-2 max-w-xl mb-8"><?php echo $p['desc'] ?? ''; ?></p>
                
                <div class="flex items-center space-x-4 text-[9px] font-black tracking-widest uppercase text-primary border-b border-primary/10 pb-2 w-fit group-hover:border-accent group-hover:text-accent transition-all duration-500">
                    <span>PROJEYİ İNCELE</span>
                    <div class="w-8 h-px bg-primary group-hover:bg-accent group-hover:w-16 transition-all duration-500"></div>
                </div>
            </div>
        </div>
        <?php endforeach; endif; ?>
    </div>
</section>

<!-- Process Section -->
<section class="py-40 bg-primary text-white relative overflow-hidden">
    <div class="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div class="max-w-7xl mx-auto px-6 relative z-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div class="max-w-2xl" data-aos="fade-right">
                <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'home_process_subtitle', 'Süreçlerimiz'); ?></span>
                <h2 class="text-4xl md:text-6xl font-bold leading-tight"><?php echo get_content($db, 'home_process_title', 'Mükemmelliği Nasıl <span class="text-accent italic font-light">İnşa Ediyoruz?</span>'); ?></h2>
            </div>
            <p class="text-gray-400 max-w-sm text-sm font-light leading-relaxed" data-aos="fade-left">
                <?php echo get_content($db, 'home_process_desc', 'Her bir projemiz, ilk eskizden anahtar teslimine kadar uzman ekiplerimizce titizlikle takip edilir.'); ?>
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-1">
            <?php foreach($process as $index => $step): ?>
            <div class="group relative bg-white/5 p-12 hover:bg-white/10 transition-all duration-500 border border-white/5" data-aos="fade-up" data-aos-delay="<?php echo $index * 100; ?>">
                <span class="text-6xl font-black text-white/5 absolute top-8 right-8 group-hover:text-accent/10 transition-colors uppercase">0<?php echo $index + 1; ?></span>
                <div class="text-accent mb-10 transform group-hover:scale-110 transition-transform duration-300">
                    <i data-lucide="<?php echo $step['icon']; ?>" class="w-8 h-8"></i>
                </div>
                <h4 class="text-xl font-bold mb-4 uppercase"><?php echo $step['title']; ?></h4>
                <p class="text-gray-400 text-xs font-light leading-relaxed"><?php echo $step['description']; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Testimonials -->
<section class="py-40 bg-gray-50">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-20" data-aos="fade-up">
            <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'home_testimonials_subtitle', 'Referanslar'); ?></span>
            <h2 class="text-4xl md:text-5xl font-bold text-primary"><?php echo get_content($db, 'home_testimonials_title', 'Neden Bizi Seçiyorlar?'); ?></h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
            <?php foreach($testimonials as $index => $item): ?>
            <div class="flex flex-col h-full bg-white p-12 border-t-4 border-accent shadow-sm" data-aos="fade-up" data-aos-delay="<?php echo $index * 200; ?>">
                <i data-lucide="quote" class="text-accent/20 mb-8 w-10 h-10"></i>
                <p class="text-gray-600 mb-10 flex-1 italic font-light leading-relaxed font-serif text-lg">"<?php echo $item['text']; ?>"</p>
                <div class="flex items-center">
                    <div class="w-10 h-px bg-accent mr-4"></div>
                    <div>
                        <h5 class="font-bold text-primary text-sm uppercase tracking-wider"><?php echo $item['name']; ?></h5>
                        <p class="text-[10px] text-gray-400 uppercase tracking-widest"><?php echo $item['role'] ?? 'Müşteri'; ?></p>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- CTA -->
<?php if(!empty($cta)): ?>
<section class="py-40 relative">
    <div class="max-w-5xl mx-auto px-6 text-center" data-aos="zoom-in">
        <h2 class="text-4xl md:text-7xl font-extrabold text-primary mb-12 tracking-tighter">
            <?php echo $cta['title'] ?? 'Hayalinizi İnşa Edelim'; ?>
        </h2>
        <p class="text-gray-400 text-lg mb-16 max-w-2xl mx-auto font-light leading-relaxed">
            <?php echo $cta['description'] ?? 'Prestijli projelerimizde yerinizi almak için uzman ekibimizle görüşün.'; ?>
        </p>
        <a href="<?php echo $cta['buttonLink'] ?? 'iletisim.php'; ?>" class="bg-primary text-white py-6 px-12 rounded-sm font-bold tracking-[0.2em] text-xs hover:bg-black transition-all shadow-xl uppercase"><?php echo $cta['buttonText'] ?? 'İLETİŞİME GEÇİN'; ?></a>
    </div>
</section>
<?php endif; ?>

<?php renderFooter($db); ?>
