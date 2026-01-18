<?php 
require_once 'auth.php'; 

// AUTO-FIX: Eksik sütunları otomatik ekle
try {
    $db->exec("ALTER TABLE settings ADD COLUMN IF NOT EXISTS googleMapsIframe TEXT DEFAULT NULL");
    $db->exec("ALTER TABLE settings ADD COLUMN IF NOT EXISTS whatsappNumber VARCHAR(20) DEFAULT NULL");
} catch (Exception $e) {
    // IF NOT EXISTS desteklemeyen sürümler için alternatif
    try {
        $db->query("SELECT googleMapsIframe FROM settings LIMIT 1");
    } catch (Exception $e2) {
        $db->exec("ALTER TABLE settings ADD googleMapsIframe TEXT DEFAULT NULL");
        $db->exec("ALTER TABLE settings ADD whatsappNumber VARCHAR(20) DEFAULT NULL");
    }
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Sistem Ayarları - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .config-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; transition: all 0.3s; color: #1a1a1a; }
        .input-clean:focus { background: white; border-color: #c2a16d; outline: none; box-shadow: 0 0 15px rgba(194,161,109,0.1); }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Sistem <span class="text-accent italic font-light lowercase font-serif">Konfigürasyon</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Platform Marka Kimliği ve Global Ayarlar</p>
        </div>

        <?php
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['save_settings'])) {
    $siteName = $_POST['siteName'];
    $metaDescription = $_POST['metaDescription'];
    $accentColor = $_POST['accentColor'];
    $primaryColor = $_POST['primaryColor'];
    $logoLight = $_POST['logoLight'];
    $logoDark = $_POST['logoDark'];
    $googleMapsIframe = $_POST['googleMapsIframe'] ?? '';
    $whatsappNumber = $_POST['whatsappNumber'] ?? '';

    try {
        $stmt = $db->prepare("UPDATE settings SET siteName = ?, metaDescription = ?, logoLight = ?, logoDark = ?, googleMapsIframe = ?, whatsappNumber = ?, primaryColor = ?, accentColor = ? WHERE id = 1");
        $stmt->execute([$siteName, $metaDescription, $logoLight, $logoDark, $googleMapsIframe, $whatsappNumber, $primaryColor, $accentColor]);
        $success = "Obsidian Sistem Ayarları ve Yeni Özellikler Güncellendi.";
    } catch (PDOException $e) {
        $error = "HATA: Veritabanı sütunları (Harita/WhatsApp) henüz eklenmemiş olabilir. Lütfen check_db.php dosyasını çalıştırın veya teknik destek alın.";
    }
}
        if (isset($success)) {
            echo '<div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce tracking-widest uppercase">' . $success . '</div>';
        }
        if (isset($error)) {
            echo '<div class="fixed top-8 right-8 z-[100] bg-red-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-fade-in tracking-widest uppercase">' . $error . '</div>';
        }
        $settings = $db->query("SELECT * FROM settings WHERE id = 1")->fetch();
        ?>

        <form method="POST" class="max-w-4xl space-y-10">
            <input type="hidden" name="save_settings" value="1">
            
            <div class="config-card p-12 space-y-10 border border-gray-100 shadow-sm">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between pl-2">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Logo (Açık Zemin / Header)</label>
                            <span class="text-[8px] bg-blue-50 text-blue-500 px-2 py-1 rounded-md font-bold tracking-widest">ÖNERİLEN: 400x160 PNG</span>
                        </div>
                        <div class="flex flex-col space-y-3">
                            <input type="text" name="logoLight" id="logoLightUrl" value="<?php echo $settings['logoLight']; ?>" class="w-full input-clean rounded-2xl p-5 font-mono text-xs" placeholder="Görsel URL veya Yükle...">
                            <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                                <input type="file" class="hidden image-uploader" data-target="logoLightUrl">
                                <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                                <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">DOSYA SEÇ VE YÜKLE</span>
                            </label>
                        </div>
                    </div>
                    <!-- Logo Dark Section -->
                    <div class="space-y-4">
                        <div class="flex items-center justify-between pl-2">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Logo (Koyu Zemin / Footer)</label>
                            <span class="text-[8px] bg-blue-50 text-blue-500 px-2 py-1 rounded-md font-bold tracking-widest">ÖNERİLEN: 400x160 PNG</span>
                        </div>
                        <div class="flex flex-col space-y-3">
                            <input type="text" name="logoDark" id="logoDarkUrl" value="<?php echo $settings['logoDark']; ?>" class="w-full input-clean rounded-2xl p-5 font-mono text-xs" placeholder="Görsel URL veya Yükle...">
                            <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                                <input type="file" class="hidden image-uploader" data-target="logoDarkUrl">
                                <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                                <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">DOSYA SEÇ VE YÜKLE</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Platform İsmi</label>
                        <input type="text" name="siteName" value="<?php echo $settings['siteName']; ?>" class="w-full input-clean rounded-2xl p-5 font-extrabold uppercase tracking-widest text-sm">
                    </div>
                    <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Kurumsal Vurgu Rengi</label>
                        <div class="flex space-x-3">
                            <input type="color" value="<?php echo $settings['accentColor']; ?>" oninput="this.nextElementSibling.value = this.value" class="w-14 h-14 rounded-2xl cursor-pointer bg-white border border-gray-100 p-1 appearance-none [&::-webkit-color-swatch]:rounded-xl [&::-webkit-color-swatch]:border-none">
                            <input type="text" name="accentColor" value="<?php echo $settings['accentColor']; ?>" class="flex-1 input-clean rounded-2xl p-5 font-mono text-center text-sm font-bold">
                        </div>
                    </div>
                </div>

                <div class="space-y-4">
                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Gövde Arka Plan Rengi</label>
                    <div class="flex space-x-3">
                         <input type="color" value="<?php echo $settings['primaryColor']; ?>" oninput="this.nextElementSibling.value = this.value" class="w-14 h-14 rounded-2xl cursor-pointer bg-white border border-gray-100 p-1 appearance-none [&::-webkit-color-swatch]:rounded-xl [&::-webkit-color-swatch]:border-none">
                         <input type="text" name="primaryColor" value="<?php echo $settings['primaryColor']; ?>" class="flex-1 input-clean rounded-2xl p-5 font-mono text-center text-sm font-bold">
                    </div>
                </div>

                <div class="space-y-4">
                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Arama Motoru (SEO) Açıklaması</label>
                    <textarea name="metaDescription" rows="4" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm"><?php echo $settings['metaDescription']; ?></textarea>
                </div>

                <div class="pt-8 border-t border-gray-50 space-y-10">
                    <h3 class="font-black text-[10px] uppercase tracking-[0.4em] text-gray-400 flex items-center">
                        <i data-lucide="map-pin" class="w-3 h-3 mr-3 text-accent transition-transform group-hover:rotate-12"></i>
                        Lokasyon & İletişim Araçları
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div class="space-y-4">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Google Haritalar (Iframe Kodu)</label>
                            <textarea name="googleMapsIframe" rows="4" class="w-full input-clean rounded-2xl p-5 font-mono text-[10px]" placeholder='<iframe src="..." ...></iframe>'><?php echo htmlspecialchars($settings['googleMapsIframe'] ?? ''); ?></textarea>
                            <p class="text-[9px] text-gray-400 italic">Haritadaki "Paylaş > Harita Yerleştir" kısmındaki kodu buraya yapıştırın.</p>
                        </div>
                        <div class="space-y-4">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">WhatsApp Numarası</label>
                            <input type="text" name="whatsappNumber" value="<?php echo $settings['whatsappNumber'] ?? ''; ?>" class="w-full input-clean rounded-2xl p-5 font-bold" placeholder="905xxxxxxxxx">
                            <p class="text-[9px] text-gray-400 italic">Başına 90 ekleyerek boşluksuz yazın.</p>
                        </div>
                    </div>
                </div>

            <button type="submit" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.3em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl shadow-accent/10">
                 Yapılandırmayı Kaydet ve Sistemi Güncelle
            </button>
        </form>
    </main>
    <script>
        lucide.createIcons();

        // AJAX Image Upload Logic
        document.querySelectorAll('.image-uploader').forEach(input => {
            input.addEventListener('change', async function() {
                const targetId = this.dataset.target;
                const targetInput = document.getElementById(targetId);
                const file = this.files[0];
                if (!file) return;

                const formData = new FormData();
                formData.append('image', file);

                const originalBtn = this.parentElement;
                const originalText = originalBtn.querySelector('span').innerText;
                originalBtn.querySelector('span').innerText = "YÜKLENİYOR...";
                originalBtn.style.opacity = "0.6";

                try {
                    const response = await fetch('../api/upload.php', {
                        method: 'POST',
                        body: formData
                    });
                    const data = await response.json();
                    if (data.success) {
                        targetInput.value = data.url;
                        originalBtn.querySelector('span').innerText = "YÜKLENDİ!";
                        setTimeout(() => originalBtn.querySelector('span').innerText = originalText, 2000);
                    } else {
                        alert(data.error || "Yükleme başarısız!");
                        originalBtn.querySelector('span').innerText = "HATA OLUŞTU";
                    }
                } catch (error) {
                    console.error(error);
                    alert("Bir hata oluştu.");
                } finally {
                    originalBtn.style.opacity = "1";
                }
            });
        });
    </script>
</body>
</html>
