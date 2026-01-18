<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_about'])) {
    $title = $_POST['title'];
    $badge = $_POST['badge'];
    $description = $_POST['description'];
    $image = $_POST['image'];
    $cardTitle = $_POST['cardTitle'];
    $cardSubtitle = $_POST['cardSubtitle'];

    $stmt = $db->prepare("UPDATE about_section SET title = ?, badge = ?, description = ?, image = ?, cardTitle = ?, cardSubtitle = ? WHERE id = 1");
    $stmt->execute([$title, $badge, $description, $image, $cardTitle, $cardSubtitle]);
    $success = "Hakkımızda Bölümü Güncellendi.";
}

$about = $db->query("SELECT * FROM about_section WHERE id = 1")->fetch() ?: [];
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Hakkımızda Yönetimi - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .edit-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; color: #1a1a1a; }
        .input-clean:focus { border-color: #c2a16d; outline: none; background: white; }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Hakkımızda <span class="text-accent italic font-light lowercase font-serif">Bölümü</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Ana Sayfa Tanıtım ve Vizyon Alanı</p>
        </div>

        <?php if(isset($success)): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 space-y-8">
                <div class="edit-card p-10 space-y-8">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Giriş Başlığı (Büyük)</label>
                        <input type="text" name="title" value="<?php echo $about['title'] ?? ''; ?>" class="w-full input-clean rounded-2xl p-6 font-extrabold text-xl uppercase tracking-tight">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Küçük Etiket (Badge)</label>
                        <input type="text" name="badge" value="<?php echo $about['badge'] ?? ''; ?>" class="w-full input-clean rounded-2xl p-5 text-sm font-bold uppercase tracking-widest">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Tanıtım Metni</label>
                        <textarea name="description" rows="6" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm"><?php echo $about['description'] ?? ''; ?></textarea>
                    </div>
                </div>

                <div class="edit-card p-10 space-y-8">
                    <h3 class="font-black text-[10px] uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-4">VURGULANAN KART KUTUSU (GÖRSEL ÜSTÜ)</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Sayı / Ana Metin</label>
                            <input type="text" name="cardTitle" value="<?php echo $about['cardTitle'] ?? '15'; ?>" class="w-full input-clean rounded-2xl p-5 text-xl font-black">
                        </div>
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Alt Yazı</label>
                            <input type="text" name="cardSubtitle" value="<?php echo $about['cardSubtitle'] ?? 'Yıllık Tecrübe'; ?>" class="w-full input-clean rounded-2xl p-5 text-xs font-bold uppercase tracking-widest">
                        </div>
                    </div>
                </div>
            </div>

            <div class="space-y-8">
                <div class="edit-card p-8 space-y-6">
                    <div class="flex items-center justify-between pl-2">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Bölüm Görseli</label>
                        <span class="text-[8px] bg-blue-50 text-blue-500 px-2 py-1 rounded-md font-bold tracking-widest uppercase">DİKEY: 800x1000 PX</span>
                    </div>
                    <div class="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 mb-4">
                        <img src="<?php echo $about['image'] ?? ''; ?>" id="aboutPreview" class="w-full h-full object-cover">
                    </div>
                    <input type="text" name="image" id="aboutImageUrl" value="<?php echo $about['image'] ?? ''; ?>" class="w-full input-clean rounded-2xl p-4 text-[10px] font-mono mb-4">
                    
                    <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                        <input type="file" id="aboutUploader" class="hidden">
                        <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                        <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">YENİ GÖRSEL YÜKLE</span>
                    </label>
                </div>

                <button type="submit" name="update_about" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.3em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl">
                     Değişiklikleri Yayınla
                </button>
            </div>
        </form>
    </main>

    <script>
        lucide.createIcons();

        document.getElementById('aboutUploader').addEventListener('change', async function() {
            const file = this.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('image', file);

            const labelBtn = this.parentElement;
            labelBtn.querySelector('span').innerText = "YÜKLENİYOR...";

            try {
                const response = await fetch('../api/upload.php', { method: 'POST', body: formData });
                const data = await response.json();
                if (data.success) {
                    document.getElementById('aboutImageUrl').value = data.url;
                    document.getElementById('aboutPreview').src = data.url;
                    labelBtn.querySelector('span').innerText = "TAMAMLANDI!";
                }
            } catch (e) {
                alert("Hata!");
            } finally {
                setTimeout(() => labelBtn.querySelector('span').innerText = "YENİ GÖRSEL YÜKLE", 2000);
            }
        });
    </script>
</body>
</html>
