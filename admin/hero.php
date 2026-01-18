<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_hero'])) {
    $title = $_POST['title'];
    $subtitle = $_POST['subtitle'];
    $description = $_POST['description'];
    $image = $_POST['image'];
    $buttonText = $_POST['buttonText'];
    $buttonLink = $_POST['buttonLink'];

    $stmt = $db->prepare("UPDATE hero SET title = ?, subtitle = ?, description = ?, image = ?, buttonText = ?, buttonLink = ? WHERE id = 1");
    $stmt->execute([$title, $subtitle, $description, $image, $buttonText, $buttonLink]);
    $success = "Banner (Hero) Alanı Başarıyla Güncellendi.";
}

$hero = $db->query("SELECT * FROM hero WHERE id = 1")->fetch();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Banner Yönetimi - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .edit-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; transition: all 0.3s; color: #1a1a1a; }
        .input-clean:focus { background: white; border-color: #c2a16d; outline: none; box-shadow: 0 0 15px rgba(194,161,109,0.1); }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Banner <span class="text-accent italic font-light lowercase font-serif">Yönetimi</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Ana Sayfa Karşılama Ekranı (Hero Section)</p>
        </div>

        <?php if(isset($success)): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 space-y-8">
                <div class="edit-card p-10 space-y-8">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Ana Başlık (H1)</label>
                        <input type="text" name="title" value="<?php echo $hero['title']; ?>" class="w-full input-clean rounded-2xl p-6 font-extrabold text-xl uppercase tracking-tight">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Üst Başlık (Subtitle)</label>
                        <input type="text" name="subtitle" value="<?php echo $hero['subtitle']; ?>" class="w-full input-clean rounded-2xl p-5 text-sm font-bold uppercase tracking-widest">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Açıklama Metni</label>
                        <textarea name="description" rows="4" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm"><?php echo $hero['description']; ?></textarea>
                    </div>
                </div>

                <div class="edit-card p-10 space-y-8">
                    <h3 class="font-black text-[10px] uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-4">AKSİYON BUTONU</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Buton Metni</label>
                            <input type="text" name="buttonText" value="<?php echo $hero['buttonText']; ?>" class="w-full input-clean rounded-2xl p-5 text-xs font-bold uppercase tracking-widest">
                        </div>
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Buton Linki</label>
                            <input type="text" name="buttonLink" value="<?php echo $hero['buttonLink']; ?>" class="w-full input-clean rounded-2xl p-5 text-xs font-mono">
                        </div>
                    </div>
                </div>
            </div>

            <div class="space-y-8">
                <div class="edit-card p-8 space-y-6">
                    <div class="flex items-center justify-between pl-2">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Banner Görseli</label>
                        <span class="text-[8px] bg-amber-50 text-amber-600 px-2 py-1 rounded-md font-bold tracking-widest uppercase">EN İYİ: 1920x1080 JPG/WEBP</span>
                    </div>
                    <div class="aspect-video w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 mb-4">
                        <img src="<?php echo $hero['image']; ?>" id="heroPreview" class="w-full h-full object-cover">
                    </div>
                    <input type="text" name="image" id="heroImageUrl" value="<?php echo $hero['image']; ?>" class="w-full input-clean rounded-2xl p-4 text-[10px] font-mono mb-4">
                    
                    <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                        <input type="file" id="heroUploader" class="hidden">
                        <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                        <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">GÖRSELİ DEĞİŞTİR</span>
                    </label>
                </div>

                <button type="submit" name="update_hero" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.3em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl shadow-accent/10">
                     Görünümü Kaydet ve Güncelle
                </button>
            </div>
        </form>
    </main>

    <script>
        lucide.createIcons();

        // AJAX Image Upload
        document.getElementById('heroUploader').addEventListener('change', async function() {
            const file = this.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('image', file);

            const labelBtn = this.parentElement;
            const originalText = labelBtn.querySelector('span').innerText;
            labelBtn.querySelector('span').innerText = "YÜKLENİYOR...";

            try {
                const response = await fetch('../api/upload.php', { method: 'POST', body: formData });
                const data = await response.json();
                if (data.success) {
                    document.getElementById('heroImageUrl').value = data.url;
                    document.getElementById('heroPreview').src = data.url;
                    labelBtn.querySelector('span').innerText = "TAMAMLANDI!";
                } else {
                    alert(data.error);
                }
            } catch (e) {
                alert("Yükleme hatası!");
            } finally {
                setTimeout(() => labelBtn.querySelector('span').innerText = originalText, 2000);
            }
        });
    </script>
</body>
</html>
