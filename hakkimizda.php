<?php
require_once 'api/connect.php';
require_once 'functions.php';

$about = $db->query("SELECT * FROM about_section WHERE id = 1")->fetch() ?: [];
$milestones = [
    ['year' => '2008', 'title' => 'İmza Atıldı', 'desc' => 'İstanbul merkezli butik bir mimarlık ofisi olarak yolculuğumuza başladık.'],
    ['year' => '2015', 'title' => 'Genişleyen Vizyon', 'desc' => 'İlk büyük çaplı konut projemiz ile sektörde "Kalite ve Estetik" ödülüne layık görüldük.'],
    ['year' => '2024', 'title' => 'Moderna Çağı', 'desc' => 'Uluslararası standartlarda, sürdürülebilir ve akıllı projelerle geleceği inşa ediyoruz.']
];

renderHeader($db, "Hakkımızda");
?>

<div class="bg-primary py-32 text-center text-white relative overflow-hidden">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-6" data-aos="zoom-out">
        <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'about_hero_subtitle', 'KİMLİĞİMİZ'); ?></span>
        <h1 class="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter uppercase"><?php echo get_content($db, 'about_hero_title', 'Geleceği Tasarlıyoruz'); ?></h1>
        <p class="text-gray-400 font-light text-lg"><?php echo $about['subtitle'] ?? 'Modernaİnşaat, modern mimarinin ve sağlam mühendisliğin buluşma noktasıdır.'; ?></p>
    </div>
</div>

<!-- Mission / Vision -->
<section class="py-40 max-w-7xl mx-auto px-6">
    <div class="grid md:grid-cols-3 gap-16">
        <div class="bg-white p-12 border-t-8 border-primary shadow-2xl group transition-all duration-500 hover:-translate-y-2" data-aos="fade-up">
            <i data-lucide="target" class="h-10 w-10 text-accent mb-8 group-hover:scale-110 transition-transform"></i>
            <h2 class="text-2xl font-bold text-primary mb-6 uppercase tracking-widest">Misyonumuz</h2>
            <p class="text-gray-500 font-light leading-relaxed">
                Yaşam alanlarını sadece binalar olarak değil, gelecek nesillere miras kalacak birer sanat eseri ve güvenli liman olarak inşa etmek.
            </p>
        </div>
        <div class="bg-white p-12 border-t-8 border-accent shadow-2xl group transition-all duration-500 hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
            <i data-lucide="trending-up" class="h-10 w-10 text-primary mb-8 group-hover:scale-110 transition-transform"></i>
            <h2 class="text-2xl font-bold text-primary mb-6 uppercase tracking-widest">Vizyonumuz</h2>
            <p class="text-gray-500 font-light leading-relaxed">
                Modern mimari trendlerini belirleyen, sürdürülebilir ve teknoloji ile bütünleşmiş projelerle dunya çapında bir referans noktası olmak.
            </p>
        </div>
        <div class="bg-white p-12 border-t-8 border-primary shadow-2xl group transition-all duration-500 hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
            <i data-lucide="shield-check" class="h-10 w-10 text-accent mb-8 group-hover:scale-110 transition-transform"></i>
            <h2 class="text-2xl font-bold text-primary mb-6 uppercase tracking-widest">Değerlerimiz</h2>
            <p class="text-gray-500 font-light leading-relaxed">
                Her milimetrede mükemmellik, koşulsuz güven, çevreye saygı ve insan odaklı tasarım felsefesi ile değer katıyoruz.
            </p>
        </div>
    </div>
</section>

<!-- Main About Content -->
<section class="py-40 bg-white">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div class="relative" data-aos="fade-right">
                <div class="aspect-[4/5] bg-gray-100 rounded-sm overflow-hidden shadow-2xl">
                    <img src="<?php echo $about['image'] ?? 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070'; ?>" class="w-full h-full object-cover">
                </div>
            </div>
            <div data-aos="fade-left">
                <h2 class="text-5xl font-extrabold text-primary mb-12 leading-tight uppercase"><?php echo $about['title'] ?? 'Vizyoner Mimari'; ?></h2>
                <div class="prose prose-lg text-gray-500 font-light leading-relaxed mb-12">
                    <?php echo nl2br($about['description'] ?? ''); ?>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Team Section -->
<section class="py-40 bg-gray-50">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-24" data-aos="fade-up">
            <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">KADROMUZ</span>
            <h2 class="text-4xl md:text-6xl font-extrabold text-primary tracking-tighter uppercase">Profesyonel <span class="italic font-light text-accent">Ekibimiz</span></h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <?php 
            $team = $db->query("SELECT * FROM team WHERE isActive = 1 ORDER BY order_num ASC")->fetchAll();
            foreach($team as $index => $m): ?>
            <div class="group" data-aos="fade-up" data-aos-delay="<?php echo $index * 100; ?>">
                <div class="aspect-square bg-white rounded-3xl overflow-hidden shadow-xl mb-8 relative border border-gray-100">
                    <img src="<?php echo $m['image']; ?>" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100">
                    <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                        <div class="flex space-x-4 text-white">
                             <a href="#" class="hover:text-accent transition-colors"><i data-lucide="linkedin" class="w-5 h-5"></i></a>
                             <a href="#" class="hover:text-accent transition-colors"><i data-lucide="instagram" class="w-5 h-5"></i></a>
                        </div>
                    </div>
                </div>
                <div class="text-center">
                    <h4 class="text-xl font-black text-primary uppercase tracking-tight"><?php echo $m['name']; ?></h4>
                    <p class="text-accent text-[9px] font-black tracking-widest uppercase mt-1"><?php echo $m['role']; ?></p>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php renderFooter($db); ?>
