<?php
require_once 'auth.php';

if (isset($_GET['delete'])) {
    $id = $_GET['delete'];
    $stmt = $db->prepare("DELETE FROM team WHERE id = ?");
    $stmt->execute([$id]);
    header("Location: team.php?success=1");
    exit;
}

$team = $db->query("SELECT * FROM team ORDER BY order_num ASC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Ekip Yönetimi - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .member-card { background: white; border: 1px solid #f1f5f9; border-radius: 1.5rem; transition: all 0.3s; }
        .member-card:hover { border-color: #c2a16d; box-shadow: 0 10px 30px rgba(0,0,0,0.03); transform: translateY(-5px); }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12 flex justify-between items-end">
            <div>
                <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Ekip <span class="text-accent italic font-light lowercase font-serif">Üyeleri</span></h2>
                <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Müdür, Mimar ve Personel Kadrosu</p>
            </div>
            <a href="team_add.php" class="accent-bg text-white px-8 py-4 rounded-xl font-bold text-[10px] tracking-widest uppercase shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all flex items-center space-x-3">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>YENİ ÜYE EKLE</span>
            </a>
        </div>

        <?php if(isset($_GET['success'])): ?>
            <div class="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-xl font-extrabold text-[10px] tracking-[0.2em] shadow-2xl animate-bounce uppercase">İşlem Başarılı!</div>
        <?php endif; ?>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php foreach($team as $member): ?>
            <div class="member-card p-6 flex items-center space-x-6">
                <div class="w-24 h-24 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
                    <img src="<?php echo $member['image']; ?>" class="w-full h-full object-cover">
                </div>
                <div class="flex-1">
                    <h3 class="text-lg font-black text-[#1a1a1a] uppercase truncate"><?php echo $member['name']; ?></h3>
                    <p class="text-accent text-[9px] font-black tracking-widest uppercase mb-4"><?php echo $member['role']; ?></p>
                    <div class="flex items-center space-x-2">
                        <a href="team_edit.php?id=<?php echo $member['id']; ?>" class="p-2 bg-blue-50 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                            <i data-lucide="edit-3" class="w-4 h-4"></i>
                        </a>
                        <a href="team.php?delete=<?php echo $member['id']; ?>" onclick="return confirm('Silmek istediğinize emin misiniz?')" class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </a>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
