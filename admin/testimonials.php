<?php
require_once 'auth.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['save_testimonials'])) {
    foreach($_POST['testimonials'] as $id => $data) {
        $stmt = $db->prepare("UPDATE testimonials SET name = ?, role = ?, text = ? WHERE id = ?");
        $stmt->execute([$data['name'], $data['role'], $data['text'], $id]);
    }
    $success = "Referans Yorumları Güncellendi.";
}

$testimonials = $db->query("SELECT * FROM testimonials")->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Referanslar - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .quote-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; transition: all 0.3s; }
        .quote-card:hover { border-color: #c2a16d; shadow: 0 10px 30px rgba(0,0,0,0.03); }
        .input-clean { background: #fcfcfc; border: 1px solid #f1f5f9; color: #1a1a1a; }
        .input-clean:focus { border-color: #c2a16d; outline: none; background: white; }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Müşteri <span class="text-accent italic font-light lowercase font-serif">Referansları</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Müşteri Memnuniyeti ve Başarı Hikayeleri</p>
        </div>

        <?php if(isset($success)): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 pb-32">
            <input type="hidden" name="save_testimonials" value="1">
            
            <?php foreach($testimonials as $t): ?>
            <div class="quote-card p-10 space-y-6 flex flex-col">
                <div class="flex items-center space-x-5 border-b border-gray-50 pb-8 mb-4">
                    <div class="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                         <i data-lucide="quote" class="w-6 h-6"></i>
                    </div>
                    <div class="flex-1 space-y-2">
                        <input type="text" name="testimonials[<?php echo $t['id']; ?>][name]" value="<?php echo $t['name']; ?>" class="w-full input-clean rounded-xl p-3 font-extrabold text-sm uppercase tracking-tight" placeholder="İsim Soyisim">
                        <input type="text" name="testimonials[<?php echo $t['id']; ?>][role]" value="<?php echo $t['role']; ?>" class="w-full input-clean rounded-xl p-2 text-[10px] font-black text-accent uppercase tracking-widest" placeholder="Ünvan / Rol">
                    </div>
                </div>
                <div class="flex-1 space-y-3">
                    <label class="text-[9px] font-black text-gray-400 uppercase tracking-widest pl-2">Referans Mesajı</label>
                    <textarea name="testimonials[<?php echo $t['id']; ?>][text]" rows="4" class="w-full input-clean rounded-2xl p-6 font-light italic leading-relaxed text-sm text-gray-600" placeholder="Yorum metni..."><?php echo $t['text']; ?></textarea>
                </div>
            </div>
            <?php endforeach; ?>

            <div class="fixed bottom-10 left-1/2 -translate-x-1/2 ml-36">
                <button type="submit" class="accent-bg text-white px-20 py-6 rounded-3xl font-extrabold text-[11px] tracking-[0.4em] uppercase hover:shadow-2xl hover:shadow-accent/40 active:scale-95 transition-all shadow-xl shadow-accent/20">
                    GÖRÜŞLERİ SİSTEME YAYINLA
                </button>
            </div>
        </form>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
