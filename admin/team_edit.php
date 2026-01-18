<?php
require_once 'auth.php';

if (!isset($_GET['id'])) { header("Location: team.php"); exit; }
$id = $_GET['id'];
$member = $db->prepare("SELECT * FROM team WHERE id = ?");
$member->execute([$id]);
$m = $member->fetch();
if (!$m) { header("Location: team.php"); exit; }

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_member'])) {
    $name = $_POST['name'];
    $role = $_POST['role'];
    $image = $_POST['image'];
    $order_num = $_POST['order_num'];

    $stmt = $db->prepare("UPDATE team SET name = ?, role = ?, image = ?, order_num = ? WHERE id = ?");
    $stmt->execute([$name, $role, $image, $order_num, $id]);
    header("Location: team.php?success=1");
    exit;
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Üye Düzenle - Moderna Admin</title>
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
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight uppercase">Profili <span class="text-accent italic font-light lowercase font-serif">Güncelle</span></h2>
        </div>

        <form method="POST" class="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 space-y-8">
                <div class="edit-card p-10 space-y-8">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Üye İsmi</label>
                        <input type="text" name="name" value="<?php echo $m['name']; ?>" required class="w-full input-clean rounded-2xl p-5 font-black uppercase tracking-tight text-sm">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Ünvan / Rol</label>
                        <input type="text" name="role" value="<?php echo $m['role']; ?>" required class="w-full input-clean rounded-2xl p-5 text-xs font-bold uppercase tracking-widest">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Sıralama (Sayı)</label>
                        <input type="number" name="order_num" value="<?php echo $m['order_num']; ?>" class="w-full input-clean rounded-2xl p-5 text-xs font-bold">
                    </div>
                </div>
            </div>

            <div class="space-y-8">
                <div class="edit-card p-8 space-y-6">
                    <div class="flex items-center justify-between pl-2">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Üye Fotoğrafı</label>
                    </div>
                    <div class="aspect-square w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 mb-4">
                        <img src="<?php echo $m['image']; ?>" id="memberPreview" class="w-full h-full object-cover">
                    </div>
                    <input type="text" name="image" id="memberImageUrl" value="<?php echo $m['image']; ?>" class="w-full input-clean rounded-2xl p-4 text-[10px] font-mono mb-4">
                    
                    <label class="w-full flex items-center justify-center p-4 border-2 border-dashed border-gray-100 rounded-2xl hover:border-accent/40 cursor-pointer transition-all group">
                        <input type="file" id="memberUploader" class="hidden">
                        <i data-lucide="upload-cloud" class="w-4 h-4 mr-3 text-gray-300 group-hover:text-accent"></i>
                        <span class="text-[10px] font-bold text-gray-400 group-hover:text-accent uppercase tracking-widest">FOTOĞRAFI DEĞİŞTİR</span>
                    </label>
                </div>

                <button type="submit" name="update_member" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.3em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl">
                     PROFİLİ GÜNCELLE
                </button>
            </div>
        </form>
    </main>

    <script>
        lucide.createIcons();

        document.getElementById('memberUploader').addEventListener('change', async function() {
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
                    document.getElementById('memberImageUrl').value = data.url;
                    document.getElementById('memberPreview').src = data.url;
                    labelBtn.querySelector('span').innerText = "TAMAMLANDI!";
                }
            } catch (e) {
                alert("Hata!");
            } finally {
                setTimeout(() => labelBtn.querySelector('span').innerText = "FOTOĞRAFI DEĞİŞTİR", 2000);
            }
        });
    </script>
</body>
</html>
