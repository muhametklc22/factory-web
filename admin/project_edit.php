<?php
require_once 'auth.php';
$id = $_GET['id']; $project = $db->prepare("SELECT * FROM products WHERE id = ?"); $project->execute([$id]); $p = $project->fetch();
if (!$p) { header("Location: projects.php"); exit; }
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = $_POST['name']; $category = $_POST['category']; $status = $_POST['status']; $location = $_POST['location']; $area = $_POST['area']; $image = $_POST['image']; $desc = $_POST['desc'];
    $stmt = $db->prepare("UPDATE products SET name = ?, category = ?, status = ?, location = ?, area = ?, image = ?, `desc` = ? WHERE id = ?");
    $stmt->execute([$name, $category, $status, $location, $area, $image, $desc, $id]);
    header("Location: projects.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Proje Düzenle - Moderna Admin</title>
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
        <div class="mb-12 flex items-center justify-between">
            <div>
                <a href="projects.php" class="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center mb-4 hover:text-accent transition-colors">
                    <i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> GALERİYE GERİ DÖN
                </a>
                <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Proje <span class="text-accent italic font-light lowercase font-serif">Güncelle</span></h2>
            </div>
            <div class="w-24 h-16 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                <img src="<?php echo $p['image']; ?>" class="w-full h-full object-cover">
            </div>
        </div>

        <form method="POST" class="max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 space-y-8">
                <div class="form-card p-10 space-y-8 border border-gray-100 shadow-sm">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Proje İsmi</label>
                        <input type="text" name="name" value="<?php echo $p['name']; ?>" class="w-full input-clean rounded-2xl p-6 font-extrabold text-lg uppercase tracking-tight">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Kategori</label>
                            <input type="text" name="category" value="<?php echo $p['category']; ?>" class="w-full input-clean rounded-2xl p-5 text-sm">
                        </div>
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Durum</label>
                            <select name="status" class="w-full input-clean rounded-2xl p-5 appearance-none cursor-pointer text-sm font-bold uppercase tracking-widest">
                                <option value="Tamamlandı" <?php echo $p['status'] == 'Tamamlandı' ? 'selected' : ''; ?>>Tamamlandı</option>
                                <option value="Devam Ediyor" <?php echo $p['status'] == 'Devam Ediyor' ? 'selected' : ''; ?>>Devam Ediyor</option>
                                <option value="Planlama" <?php echo $p['status'] == 'Planlama' ? 'selected' : ''; ?>>Planlama</option>
                            </select>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Proje Açıklaması</label>
                        <textarea name="desc" rows="6" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm"><?php echo $p['desc']; ?></textarea>
                    </div>
                </div>
            </div>

            <div class="space-y-8">
                <div class="form-card p-8 space-y-6 border border-gray-100 shadow-sm">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Lokasyon</label>
                        <input type="text" name="location" value="<?php echo $p['location']; ?>" class="w-full input-clean rounded-2xl p-5 text-sm font-bold">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Proje Alanı</label>
                        <input type="text" name="area" value="<?php echo $p['area']; ?>" class="w-full input-clean rounded-2xl p-5 text-sm font-bold">
                    </div>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between pl-2">
                            <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Görsel Sanat</label>
                            <span class="text-[8px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md font-bold tracking-widest">ÖNERİLEN: 1200x800 PX</span>
                        </div>
                        <div class="flex flex-col space-y-3">
                            <input type="text" name="image" id="imageUrl" value="<?php echo $p['image']; ?>" class="w-full input-clean rounded-2xl p-5 text-[10px] font-mono">
                            <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                                <input type="file" id="imageUploader" class="hidden">
                                <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                                <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">YENİ DOSYA İLE DEĞİŞTİR</span>
                            </label>
                        </div>
                    </div>
                </div>

                <button type="submit" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.3em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl shadow-accent/10">
                     Geleceği Kaydet ve Yayınla
                </button>
            </div>
        </form>
    </main>
    <script>
        lucide.createIcons();

        // AJAX Image Upload Logic
        document.getElementById('imageUploader').addEventListener('change', async function() {
            const targetInput = document.getElementById('imageUrl');
            const file = this.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('image', file);

            const labelBtn = this.parentElement;
            const originalText = labelBtn.querySelector('span').innerText;
            labelBtn.querySelector('span').innerText = "DEĞİŞTİRİLİYOR...";

            try {
                const response = await fetch('../api/upload.php', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();
                if (data.success) {
                    targetInput.value = data.url;
                    labelBtn.querySelector('span').innerText = "GÖRSEL GÜNCELLENDİ!";
                    // Bonus: Canlı önizlemeyi güncelle
                    const previewImg = document.querySelector('img[src="<?php echo $p['image']; ?>"]');
                    if (previewImg) previewImg.src = data.url;
                } else {
                    alert(data.error);
                }
            } catch (e) {
                alert("Hata!");
            } finally {
                setTimeout(() => labelBtn.querySelector('span').innerText = originalText, 2000);
            }
        });
    </script>
</body>
</html>
