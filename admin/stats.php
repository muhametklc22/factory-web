<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['save_stats'])) {
    foreach($_POST['stats'] as $id => $data) {
        $stmt = $db->prepare("UPDATE stats SET number = ?, label = ?, icon = ?, order_num = ? WHERE id = ?");
        $stmt->execute([$data['number'], $data['label'], $data['icon'], $data['order_num'], $id]);
    }
    $success = "İstatistik Verileri Güncellendi.";
}

$stats = $db->query("SELECT * FROM stats ORDER BY order_num ASC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>İstatistik Yönetimi - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .stat-box { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; transition: all 0.3s; }
        .stat-box:hover { border-color: #c2a16d; transform: translateY(-5px); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; color: #1a1a1a; }
        .input-clean:focus { border-color: #c2a16d; outline: none; background: white; }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">İstatistik <span class="text-accent italic font-light lowercase font-serif">Yönetimi</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Ana Sayfa Sayısal Başarı Göstergeleri</p>
        </div>

        <?php if(isset($success)): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 pb-32">
            <input type="hidden" name="save_stats" value="1">
            
            <?php foreach($stats as $s): ?>
            <div class="stat-box p-10 space-y-6">
                <div class="flex items-center justify-between border-b border-gray-50 pb-6">
                    <div class="w-14 h-14 accent-bg rounded-2xl flex items-center justify-center text-white">
                        <i data-lucide="<?php echo $s['icon']; ?>" class="w-6 h-6"></i>
                    </div>
                    <div class="flex flex-col text-right">
                         <span class="text-[9px] font-black text-gray-300 uppercase tracking-widest">SIRA</span>
                         <input type="number" name="stats[<?php echo $s['id']; ?>][order_num]" value="<?php echo $s['order_num']; ?>" class="w-16 bg-gray-50 border-none rounded-lg p-2 text-right font-black text-xs outline-none">
                    </div>
                </div>
                
                <div class="space-y-4">
                    <div class="space-y-2">
                        <label class="text-[9px] font-black text-accent uppercase tracking-widest pl-2">Sayı / Değer</label>
                        <input type="text" name="stats[<?php echo $s['id']; ?>][number]" value="<?php echo $s['number']; ?>" class="w-full input-clean rounded-xl p-4 font-black text-xl tracking-tight text-gray-900" placeholder="Örn: 250+">
                    </div>
                    <div class="space-y-2">
                        <label class="text-[9px] font-black text-accent uppercase tracking-widest pl-2">Etiket</label>
                        <input type="text" name="stats[<?php echo $s['id']; ?>][label]" value="<?php echo $s['label']; ?>" class="w-full input-clean rounded-xl p-4 font-bold text-xs uppercase tracking-widest" placeholder="Örn: MUTLU MÜŞTERİ">
                    </div>
                    <div class="space-y-2">
                        <label class="text-[9px] font-black text-accent uppercase tracking-widest pl-2">İkon (Lucide)</label>
                        <input type="text" name="stats[<?php echo $s['id']; ?>][icon]" value="<?php echo $s['icon']; ?>" class="w-full input-clean rounded-xl p-3 text-xs font-mono text-gray-400">
                    </div>
                </div>
            </div>
            <?php endforeach; ?>

            <div class="fixed bottom-10 left-1/2 -translate-x-1/2 ml-36">
                <button type="submit" class="accent-bg text-white px-20 py-6 rounded-3xl font-extrabold text-[11px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/40 active:scale-95 transition-all shadow-xl shadow-accent/20">
                    TÜM İSTATİSTİKLERİ GÜNCELLE
                </button>
            </div>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
