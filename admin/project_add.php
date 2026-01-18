<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = $_POST['name']; $category = $_POST['category']; $status = $_POST['status']; $location = $_POST['location']; $area = $_POST['area']; $image = $_POST['image']; $desc = $_POST['desc'];
    $stmt = $db->prepare("INSERT INTO products (name, category, status, location, area, image, `desc`) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $category, $status, $location, $area, $image, $desc]);
    header("Location: projects.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Yeni Proje - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .form-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; transition: all 0.3s; color: #1a1a1a; }
        .input-clean:focus { background: white; border-color: #c2a16d; outline: none; box-shadow: 0 0 15px rgba(194,161,109,0.1); }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <a href="projects.php" class="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center mb-4 hover:text-accent transition-colors">
                <i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> GALERİYE GERİ DÖN
            </a>
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Yeni Proje <span class="text-accent italic font-light lowercase font-serif">Kayıt</span></h2>
        </div>

        <form method="POST" class="max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 space-y-8">
                <div class="form-card p-10 space-y-8 border border-gray-100 shadow-sm">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Proje İsimlendirmesi</label>
                        <input type="text" name="name" class="w-full input-clean rounded-2xl p-6 font-extrabold text-lg uppercase tracking-tight" placeholder="Örn: Royal Palace Villa">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Kategori</label>
                            <input type="text" name="category" class="w-full input-clean rounded-2xl p-5 text-sm" placeholder="Örn: Konut">
                        </div>
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Durum Seçimi</label>
                            <select name="status" class="w-full input-clean rounded-2xl p-5 appearance-none cursor-pointer text-sm font-bold uppercase tracking-widest">
                                <option value="Tamamlandı">Tamamlandı</option>
                                <option value="Devam Ediyor">Devam Ediyor</option>
                                <option value="Planlama">Planlama</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Proje Tanıtımı (Detaylı)</label>
                        <textarea name="desc" rows="6" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm" placeholder="Proje hakkında detaylı bilgiler..."></textarea>
                    </div>
                </div>
            </div>

            <div class="space-y-8">
                <div class="form-card p-8 space-y-6 border border-gray-100 shadow-sm">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Lokasyon</label>
                        <input type="text" name="location" class="w-full input-clean rounded-2xl p-5 text-sm font-bold" placeholder="Örn: Bodrum">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Proje Alanı</label>
                        <input type="text" name="area" class="w-full input-clean rounded-2xl p-5 text-sm font-bold" placeholder="Örn: 2,500 m²">
                    </div>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between pl-2">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Görsel Sanat</label>
                            <span class="text-[8px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md font-bold tracking-widest">ÖNERİLEN: 1200x800 PX</span>
                        </div>
                        <div class="flex flex-col space-y-3">
                            <input type="text" name="image" id="imageUrl" class="w-full input-clean rounded-2xl p-5 text-xs font-mono" placeholder="https://unsplash.com/... veya Yükle">
                            <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                                <input type="file" id="imageUploader" class="hidden">
                                <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                                <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">YENİ GÖRSEL YÜKLE</span>
                            </label>
                        </div>
                    </div>
                </div>

                <button type="submit" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.3em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl shadow-accent/10">
                     Projeyi Sisteme Kaydet
                </button>
            </div>
        </form>
    </main>
    <script>
        lucide.createIcons();

        // AJAX Image Upload
        document.getElementById('imageUploader').addEventListener('change', async function() {
            const targetInput = document.getElementById('imageUrl');
            const file = this.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('image', file);

            const labelBtn = this.parentElement;
            const originalText = labelBtn.querySelector('span').innerText;
            labelBtn.querySelector('span').innerText = "DOSYA YÜKLENİYOR...";

            try {
                const response = await fetch('../api/upload.php', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                if (data.success) {
                    targetInput.value = data.url;
                    labelBtn.querySelector('span').innerText = "YÜKLEME TAMAMLANDI!";
                } else {
                    alert(data.error || "Yükleme hatası!");
                }
            } catch (error) {
                alert("Sistem hatası!");
            } finally {
                setTimeout(() => labelBtn.querySelector('span').innerText = originalText, 2000);
            }
        });
    </script>
</body>
</html>
