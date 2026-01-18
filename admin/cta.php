<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_cta'])) {
    $title = $_POST['title'];
    $description = $_POST['description'];
    $buttonText = $_POST['buttonText'];
    $buttonLink = $_POST['buttonLink'];

    $stmt = $db->prepare("UPDATE cta SET title = ?, description = ?, buttonText = ?, buttonLink = ? WHERE id = 1");
    $stmt->execute([$title, $description, $buttonText, $buttonLink]);
    $success = "CTA İletişim Alanı Güncellendi.";
}

$cta = $db->query("SELECT * FROM cta WHERE id = 1")->fetch() ?: [];
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>CTA Yönetimi - Moderna Admin</title>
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
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">CTA <span class="text-accent italic font-light lowercase font-serif">Aksiyon Alanı</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Harekete Geçirici Mesaj ve İletişim Butonu</p>
        </div>

        <?php if(isset($success)): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="max-w-4xl space-y-8">
            <div class="edit-card p-12 space-y-10">
                <div class="space-y-4">
                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Vurgulu Başlık</label>
                    <input type="text" name="title" value="<?php echo $cta['title'] ?? ''; ?>" class="w-full input-clean rounded-2xl p-8 font-black text-4xl tracking-tighter uppercase">
                </div>
                
                <div class="space-y-4">
                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Alt Açıklama Metni</label>
                    <textarea name="description" rows="4" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-base italic"><?php echo $cta['description'] ?? ''; ?></textarea>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Buton Yazısı</label>
                        <input type="text" name="buttonText" value="<?php echo $cta['buttonText'] ?? ''; ?>" class="w-full input-clean rounded-2xl p-5 text-xs font-bold uppercase tracking-[0.2em]">
                    </div>
                    <div class="space-y-3">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Hedef Sayfa / URL</label>
                        <input type="text" name="buttonLink" value="<?php echo $cta['buttonLink'] ?? 'iletisim.php'; ?>" class="w-full input-clean rounded-2xl p-5 text-xs font-mono">
                    </div>
                </div>
            </div>

            <button type="submit" name="update_cta" class="w-full accent-bg text-white p-8 rounded-3xl font-extrabold text-[12px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all active:scale-[0.98]">
                 Aksiyon Alanını Yayınla
            </button>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
