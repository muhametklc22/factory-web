<?php
require_once 'api/connect.php';
require_once 'functions.php';

renderHeader($db, "Hizmetlerimiz");
?>

<div class="bg-primary py-32 text-center text-white relative overflow-hidden">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-6" data-aos="zoom-out">
        <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block"><?php echo get_content($db, 'services_hero_subtitle', 'UZMANLIKLARIMIZ'); ?></span>
        <h1 class="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter uppercase"><?php echo get_content($db, 'services_hero_title', 'Mimari <br /><span class="italic font-light text-accent">Mükemmellik</span>'); ?></h1>
        <p class="text-gray-400 font-light text-lg"><?php echo get_content($db, 'services_hero_desc', 'Hizmetlerimize yaşam alanlarınıza değer katıyoruz.'); ?></p>
    </div>
</div>

<section class="py-40 bg-white">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
            <?php 
            $services = $db->query("SELECT * FROM services WHERE isActive = 1 ORDER BY order_num ASC")->fetchAll();
            foreach($services as $index => $s): ?>
            <div class="bg-white p-20 hover:bg-primary hover:text-white transition-all duration-700 group" data-aos="fade-up" data-aos-delay="<?php echo ($index % 3) * 100; ?>">
                <div class="text-accent mb-12 group-hover:scale-110 transition-transform duration-500">
                    <i data-lucide="<?php echo $s['icon']; ?>" class="w-10 h-10"></i>
                </div>
                <h3 class="text-3xl font-bold mb-8 tracking-tight uppercase"><?php echo $s['title']; ?></h3>
                <p class="text-gray-400 font-light leading-relaxed text-lg group-hover:text-gray-300 transition-colors uppercase text-sm tracking-wider"><?php echo $s['description']; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php renderFooter($db); ?>
