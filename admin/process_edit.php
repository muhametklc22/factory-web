<?php
require_once 'auth.php';

$id = $_GET['id'];
$process = $db->prepare("SELECT * FROM processes WHERE id = ?");
$process->execute([$id]);
$p = $process->fetch();

if (!$p) { header("Location: processes.php"); exit; }

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $title = $_POST['title'];
    $description = $_POST['description'];
    $icon = $_POST['icon'];

    $stmt = $db->prepare("UPDATE processes SET title = ?, description = ?, icon = ? WHERE id = ?");
    $stmt->execute([$title, $description, $icon, $id]);
    header("Location: processes.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Süreci Düzenle - Moderna Admin</title>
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
             <a href="processes.php" class="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center mb-4 hover:text-accent transition-colors">
                <i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> SÜREÇLERE GERİ DÖN
            </a>
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Süreç <span class="text-accent italic font-light lowercase font-serif">Adımı Güncelle</span></h2>
        </div>

        <form method="POST" class="max-w-4xl space-y-8">
            <div class="form-card p-12 space-y-10 border border-gray-100 shadow-sm">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Adım Başlığı</label>
                        <input type="text" name="title" value="<?php echo $p['title']; ?>" class="w-full input-clean rounded-2xl p-5 font-extrabold uppercase tracking-widest text-sm">
                    </div>
                    <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">İkon</label>
                        <div class="flex items-center space-x-4">
                             <div class="w-14 h-14 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-accent shadow-sm"><i data-lucide="<?php echo $p['icon']; ?>"></i></div>
                             <input type="text" name="icon" value="<?php echo $p['icon']; ?>" class="flex-1 input-clean rounded-2xl p-5 font-mono text-sm font-bold">
                        </div>
                    </div>
                </div>

                <div class="space-y-4">
                    <label class="text-[10px] font-black uppercase tracking-[0.3em] text-accent pl-2">Adım Detayı (Açıklama)</label>
                    <textarea name="description" rows="5" class="w-full input-clean rounded-3xl p-6 font-light leading-relaxed text-sm"><?php echo $p['description']; ?></textarea>
                </div>
            </div>

            <button type="submit" class="w-full accent-bg text-white p-7 rounded-3xl font-extrabold text-[11px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/30 transition-all shadow-xl shadow-accent/10">
                 Süreç Bilgilerini Güncelle
            </button>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
