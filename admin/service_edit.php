<?php
require_once 'auth.php';

$id = $_GET['id'];
$service = $db->prepare("SELECT * FROM services WHERE id = ?");
$service->execute([$id]);
$s = $service->fetch();

if (!$s) { header("Location: services.php"); exit; }

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $title = $_POST['title'];
    $description = $_POST['description'];
    $icon = $_POST['icon'];
    $isActive = isset($_POST['isActive']) ? 1 : 0;

    $stmt = $db->prepare("UPDATE services SET title = ?, description = ?, icon = ?, isActive = ? WHERE id = ?");
    $stmt->execute([$title, $description, $icon, $isActive, $id]);
    header("Location: services.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Hizmeti Düzenle - Moderna Admin</title>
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
             <a href="services.php" class="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center mb-4 hover:text-accent transition-colors">
                <i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> KATALOĞA GERİ DÖN
            </a>
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Hizmet <span class="text-accent italic font-light lowercase font-serif">Güncelleme</span></h2>
        </div>

        <form method="POST" class="max-w-4xl space-y-8">
            <div class="form-card p-12 space-y-10 border border-gray-100 shadow-sm">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Hizmet Başlığı</label>
                        <input type="text" name="title" value="<?php echo $s['title']; ?>" class="w-full input-clean rounded-2xl p-5 font-extrabold uppercase tracking-widest text-sm">
                    </div>
                    <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">İkon Kimliği (Lucide)</label>
                        <div class="flex items-center space-x-4">
                             <div class="w-14 h-14 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-accent shadow-sm"><i data-lucide="<?php echo $s['icon']; ?>"></i></div>
                             <input type="text" name="icon" value="<?php echo $s['icon']; ?>" class="flex-1 input-clean rounded-2xl p-5 font-mono text-sm font-bold">
                        </div>
                    </div>
                </div>

                <div class="space-y-4">
                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Hizmet Açıklaması</label>
                    <textarea name="description" rows="5" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm"><?php echo $s['description']; ?></textarea>
                </div>

                <div class="flex items-center space-x-5 p-6 bg-gray-50/50 border border-gray-100/50 rounded-2xl w-fit">
                    <div class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="isActive" id="isActive" <?php echo $s['isActive'] ? 'checked' : ''; ?> class="sr-only peer">
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-selected:bg-accent peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                        <label for="isActive" class="ml-4 text-xs font-extrabold uppercase tracking-widest text-gray-500 cursor-pointer select-none">Hizmeti Sitede Göster</label>
                    </div>
                </div>
            </div>

            <button type="submit" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl shadow-accent/10">
                 Hizmet Verilerini Güncelle
            </button>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
