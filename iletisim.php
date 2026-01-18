<?php
require_once 'api/connect.php';
require_once 'functions.php';

$settings = $db->query("SELECT * FROM settings WHERE id = 1")->fetch() ?: [];

renderHeader($db, "İletişim");
?>

<div class="bg-primary py-32 text-center text-white relative overflow-hidden">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div class="relative z-10 max-w-4xl mx-auto px-6" data-aos="zoom-out">
        <span class="text-accent font-medium tracking-[0.5em] uppercase text-xs mb-6 block">BİZE ULAŞIN</span>
        <h1 class="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter">İletişime <br /><span class="italic font-light text-accent">Geçin</span></h1>
        <p class="text-gray-400 font-light text-lg">Modernaİnşaat ile hayallerinizi gerçeğe dönüştürün.</p>
    </div>
</div>

<section class="py-40 bg-white">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div data-aos="fade-right">
                <h2 class="text-5xl font-black text-primary mb-12 leading-tight tracking-tighter uppercase">Projenizi <br />Konuşalım</h2>
                
                <div class="space-y-12">
                    <div class="flex items-start space-x-8 group">
                        <div class="w-16 h-16 bg-gray-50 flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm leading-none"><i data-lucide="map-pin" class="w-6 h-6"></i></div>
                        <div>
                            <h5 class="text-xs font-black tracking-widest uppercase mb-4 text-primary opacity-40">ADRES</h5>
                            <p class="text-gray-500 font-light leading-relaxed text-lg uppercase"><?php echo $settings['address'] ?? 'İSTANBUL, TÜRKİYE'; ?></p>
                        </div>
                    </div>
                    <div class="flex items-start space-x-8 group">
                        <div class="w-16 h-16 bg-gray-50 flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm leading-none"><i data-lucide="phone" class="w-6 h-6"></i></div>
                        <div>
                            <h5 class="text-xs font-black tracking-widest uppercase mb-4 text-primary opacity-40">TELEFON</h5>
                            <p class="text-gray-500 font-light leading-relaxed text-lg"><?php echo $settings['phone'] ?? '+90 212 000 0000'; ?></p>
                        </div>
                    </div>
                    <div class="flex items-start space-x-8 group">
                        <div class="w-16 h-16 bg-gray-50 flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm leading-none"><i data-lucide="mail" class="w-6 h-6"></i></div>
                        <div>
                            <h5 class="text-xs font-black tracking-widest uppercase mb-4 text-primary opacity-40">E-POSTA</h5>
                            <p class="text-gray-500 font-light leading-relaxed text-lg uppercase"><?php echo $settings['email'] ?? 'INFO@MODERNAINSAAT.COM'; ?></p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="h-full min-h-[500px] shadow-2xl relative group" data-aos="fade-left">
                <?php if(!empty($settings['googleMapsIframe'])): ?>
                    <div class="w-full h-full bg-gray-100 grayscale hover:grayscale-0 transition-all duration-1000">
                        <?php echo $settings['googleMapsIframe']; ?>
                        <style>iframe { width: 100% !important; height: 100% !important; border: 0 !important; }</style>
                    </div>
                <?php else: ?>
                    <div class="w-full h-full bg-primary flex flex-col items-center justify-center p-12 text-center">
                        <i data-lucide="map" class="w-16 h-16 text-accent mb-8 opacity-20"></i>
                        <h3 class="text-2xl font-bold text-white mb-4 uppercase tracking-widest">Ofis Konumumuz</h3>
                        <p class="text-gray-400 font-light italic">Harita bilgisi admin panelinden henüz eklenmemiş.</p>
                    </div>
                <?php endif; ?>
                
                <!-- Floating Info Card -->
                <div class="absolute -bottom-10 -right-10 bg-accent p-10 text-primary hidden xl:block shadow-2xl">
                    <h4 class="text-xl font-black mb-2 uppercase tracking-tighter">Ziyaret Edin</h4>
                    <p class="text-[10px] font-bold uppercase tracking-widest opacity-80">Hafta içi: 09:00 - 18:00</p>
                </div>
            </div>
        </div>
    </div>
</section>

<?php renderFooter($db); ?>
