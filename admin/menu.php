<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['save_menu'])) {
    // Toplu menü güncelleme
    foreach($_POST['menu'] as $id => $data) {
        $stmt = $db->prepare("UPDATE menu SET title = ?, link = ?, order_num = ?, isActive = ? WHERE id = ?");
        $isActive = isset($data['isActive']) ? 1 : 0;
        $stmt->execute([$data['title'], $data['link'], $data['order_num'], $isActive, $id]);
    }
    $success = "Menü Yapısı Başarıyla Güncellendi.";
}

$menuItems = $db->query("SELECT * FROM menu ORDER BY order_num ASC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Menü Yönetimi - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .menu-row { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 1.5rem; transition: all 0.3s; }
        .menu-row:hover { border-color: #c2a16d; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; color: #1a1a1a; }
        .input-clean:focus { border-color: #c2a16d; outline: none; background: white; }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12 flex justify-between items-center">
            <div>
                <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Menü <span class="text-accent italic font-light lowercase font-serif">Yapısı</span></h2>
                <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Navbar Navigasyon Linklerinin Yönetimi</p>
            </div>
            <button disabled class="bg-gray-100 text-gray-400 px-6 py-3 rounded-xl font-bold text-[10px] tracking-widest uppercase cursor-not-allowed">YENİ EKLE (YAKINDA)</button>
        </div>

        <?php if(isset($success)): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="max-w-5xl space-y-4 pb-32">
            <input type="hidden" name="save_menu" value="1">
            
            <div class="hidden md:grid grid-cols-12 gap-6 px-8 mb-4">
                <div class="col-span-1 text-[9px] font-black text-gray-400 uppercase tracking-widest">SIRA</div>
                <div class="col-span-4 text-[9px] font-black text-gray-400 uppercase tracking-widest">BAŞLIK</div>
                <div class="col-span-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">HEDEF LİNK (URL)</div>
                <div class="col-span-2 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right">DURUM</div>
            </div>

            <?php foreach($menuItems as $item): ?>
            <div class="menu-row p-6 grid grid-cols-12 gap-6 items-center">
                <div class="col-span-1">
                    <input type="number" name="menu[<?php echo $item['id']; ?>][order_num]" value="<?php echo $item['order_num']; ?>" class="w-full input-clean rounded-xl p-3 text-center font-bold text-xs">
                </div>
                <div class="col-span-4">
                    <input type="text" name="menu[<?php echo $item['id']; ?>][title]" value="<?php echo $item['title']; ?>" class="w-full input-clean rounded-xl p-3 font-extrabold text-xs uppercase tracking-wider">
                </div>
                <div class="col-span-5">
                    <input type="text" name="menu[<?php echo $item['id']; ?>][link]" value="<?php echo $item['link']; ?>" class="w-full input-clean rounded-xl p-3 text-xs font-mono text-gray-500">
                </div>
                <div class="col-span-2 flex justify-end items-center space-x-4">
                     <span class="text-[9px] font-black uppercase tracking-widest <?php echo $item['isActive'] ? 'text-emerald-500' : 'text-gray-300'; ?>">
                        <?php echo $item['isActive'] ? 'AKTİF' : 'PASİF'; ?>
                     </span>
                     <input type="checkbox" name="menu[<?php echo $item['id']; ?>][isActive]" <?php echo $item['isActive'] ? 'checked' : ''; ?> class="w-5 h-5 accent-accent">
                </div>
            </div>
            <?php endforeach; ?>

            <div class="fixed bottom-10 left-1/2 -translate-x-1/2 ml-36">
                <button type="submit" class="accent-bg text-white px-16 py-6 rounded-3xl font-extrabold text-[11px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/40 active:scale-95 transition-all shadow-xl shadow-accent/20 flex items-center space-x-4">
                    <i data-lucide="check-circle" class="w-4 h-4"></i>
                    <span>MENÜ YAPISINI KAYDET</span>
                </button>
            </div>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
