<?php
require_once 'api/connect.php';
require_once 'functions.php';

$products = $db->query("SELECT * FROM products ORDER BY id DESC")->fetchAll() ?: [];

renderHeader($db, "Projelerimiz");
?>

<div class="bg-primary py-32 text-center text-white relative overflow-hidden">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-6" data-aos="zoom-out">
        <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'projects_hero_subtitle', 'PROJELERİMİZ'); ?></span>
        <h1 class="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter uppercase"><?php echo get_content($db, 'projects_hero_title', 'Modern Yaşamın <br /><span class="italic font-light text-accent">İmzası</span>'); ?></h1>
        <p class="text-gray-400 font-light text-lg"><?php echo get_content($db, 'projects_hero_desc', 'Estetik ve mühendisliği buluşturan prestijli portfolyomuz.'); ?></p>
    </div>
</div>

<div class="max-w-7xl mx-auto px-6 py-32">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        <?php if (!empty($products)): foreach ($products as $index => $p): ?>
        <div class="group cursor-pointer" data-aos="fade-up" data-aos-delay="<?php echo ($index % 3) * 100; ?>">
            <div class="aspect-square bg-gray-100 relative overflow-hidden mb-8 shadow-2xl">
                <img src="<?php echo $p['image']; ?>" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                
                <div class="absolute top-6 left-6 z-20">
                    <span class="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-2xl <?php echo $p['status'] === 'Tamamlandı' ? 'bg-green-500 text-white' : ($p['status'] === 'Devam Ediyor' ? 'bg-blue-600 text-white' : 'bg-accent text-primary'); ?>">
                        <?php echo $p['status'] ?? 'Aktif Proje'; ?>
                    </span>
                </div>
                
                <div class="absolute bottom-6 left-6 z-20 overflow-hidden">
                    <span class="inline-block bg-white/90 backdrop-blur-md text-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-widest transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <?php echo $p['category']; ?>
                    </span>
                </div>
            </div>

            <div class="space-y-4">
                <h3 class="text-3xl font-black text-primary group-hover:text-accent transition-colors tracking-tighter uppercase"><?php echo $p['name']; ?></h3>
                
                <div class="flex items-center space-x-6">
                    <div class="flex items-center text-gray-400 text-xs font-bold uppercase tracking-widest">
                        <span class="text-accent mr-2">●</span> <?php echo $p['location'] ?? 'İSTANBUL'; ?>
                    </div>
                    <div class="flex items-center text-gray-400 text-xs font-bold uppercase tracking-widest">
                        <span class="text-accent mr-2">●</span> <?php echo $p['area'] ?? '450 m²'; ?>
                    </div>
                </div>

                <p class="text-gray-500 text-sm font-light leading-relaxed line-clamp-2"><?php echo $p['desc']; ?></p>

                <div class="pt-4 flex items-center justify-between border-t border-gray-100">
                    <div class="flex items-center space-x-4 text-[10px] font-black tracking-widest uppercase text-primary opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                        <span>PROJE DETAYI</span>
                        <div class="w-12 h-px bg-primary group-hover:w-20 transition-all duration-500"></div>
                    </div>
                    <i data-lucide="building" class="text-accent group-hover:scale-110 transition-transform duration-500 w-5 h-5"></i>
                </div>
            </div>
        </div>
        <?php endforeach; else: ?>
        <div class="col-span-full py-40 text-center" data-aos="fade-up">
            <i data-lucide="building" class="mx-auto text-gray-100 mb-8 w-16 h-16"></i>
            <h2 class="text-2xl font-black text-primary uppercase tracking-widest">Henüz Proje Kaydı Yok</h2>
            <p class="text-gray-400 font-light mt-4">Projelerinizi admin paneli üzerinden eklemeye hemen başlayabilirsiniz.</p>
        </div>
        <?php endif; ?>
    </div>
</div>

<?php renderFooter($db); ?>
