<?php require_once 'auth.php'; ?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Metin Yönetimi - Moderna Admin</title>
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
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Metin <span class="text-accent italic font-light lowercase font-serif">Editörü</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Tüm Statik Metinlerin Veritabanı Kontrolü</p>
        </div>

        <?php
        if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_content'])) {
            foreach ($_POST['content'] as $key => $value) {
                $stmt = $db->prepare("UPDATE dynamic_content SET content_value = ? WHERE content_key = ?");
                $stmt->execute([$value, $key]);
            }
            echo '<div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase">İÇERİKLER GÜNCELLENDİ!</div>';
        }

        $contents = $db->query("SELECT * FROM dynamic_content ORDER BY page ASC")->fetchAll();
        $pages = []; foreach ($contents as $c) { $pages[$c['page']][] = $c; }
        ?>

        <form method="POST" class="space-y-10 max-w-5xl pb-32">
            <input type="hidden" name="update_content" value="1">
            
            <?php foreach($pages as $pageName => $items): ?>
            <div class="edit-card overflow-hidden border border-gray-100 shadow-sm">
                <div class="p-8 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
                    <h3 class="font-black text-[#1a1a1a] uppercase tracking-[0.3em] text-[10px]">
                        <?php echo strtoupper($pageName); ?> SAYFASI BÖLÜMÜ
                    </h3>
                    <div class="w-10 h-1 rounded-full bg-accent/20"></div>
                </div>
                <div class="p-10 space-y-8">
                    <?php foreach($items as $item): ?>
                    <div class="space-y-3">
                        <div class="flex items-center space-x-3">
                            <span class="text-[9px] font-black uppercase tracking-[0.3em] text-accent opacity-70"><?php echo str_replace(['home_', 'about_', 'projects_'], '', $item['content_key']); ?></span>
                            <div class="h-px flex-1 bg-gray-50"></div>
                        </div>
                        <textarea name="content[<?php echo $item['content_key']; ?>]" rows="2" class="w-full input-clean rounded-2xl p-6 font-medium text-gray-800 leading-relaxed text-sm"><?php echo $item['content_value']; ?></textarea>
                    </div>
                    <?php endforeach; ?>
                </div>
            </div>
            <?php endforeach; ?>

            <div class="fixed bottom-10 left-1/2 -translate-x-1/2 ml-36">
                <button type="submit" class="accent-bg text-white px-16 py-6 rounded-3xl font-extrabold text-[11px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/40 active:scale-95 transition-all shadow-xl shadow-accent/20 flex items-center space-x-4">
                    <i data-lucide="save" class="w-4 h-4 text-white/50"></i>
                    <span>DEĞİŞİKLİKLERİ YAYINLA</span>
                </button>
            </div>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
