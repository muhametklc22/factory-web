<?php require_once 'auth.php'; ?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Mesajlar - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .message-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; transition: all 0.3s ease; }
        .message-card:hover { border-color: #c2a16d; box-shadow: 0 10px 40px rgba(0,0,0,0.03); }
        .accent-gradient { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Gelen <span class="text-accent italic font-light lowercase font-serif">Kutusu</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Müşteri Taleplerini Buradan Yönetin</p>
        </div>

        <div class="grid grid-cols-1 gap-6 max-w-4xl">
            <?php
            $messages = $db->query("SELECT * FROM messages ORDER BY id DESC")->fetchAll();
            foreach ($messages as $m):
            ?>
            <div class="message-card p-8 group relative overflow-hidden">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div class="flex items-center space-x-5">
                        <div class="w-14 h-14 accent-gradient rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-accent/10">
                            <?php echo strtoupper(substr($m['name'] ?? 'M', 0, 1)); ?>
                        </div>
                        <div>
                            <h4 class="text-gray-900 text-lg font-extrabold uppercase tracking-tight"><?php echo $m['name']; ?></h4>
                            <div class="flex items-center space-x-4 mt-0.5">
                                <span class="text-accent text-[9px] font-black uppercase tracking-widest italic"><?php echo $m['email']; ?></span>
                                <span class="w-1 h-1 rounded-full bg-gray-200"></span>
                                <span class="text-gray-400 text-[10px] font-bold tracking-tight"><?php echo date('d M Y, H:i', strtotime($m['created_at'])); ?></span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <a href="mailto:<?php echo $m['email']; ?>" class="p-3 bg-gray-50 text-gray-400 hover:bg-accent hover:text-white rounded-xl transition-all"><i data-lucide="reply" class="w-4 h-4"></i></a>
                        <a href="message_delete.php?id=<?php echo $m['id']; ?>" onclick="return confirm('Silmek istediğinize emin misiniz?')" class="p-3 bg-red-50 text-red-300 hover:bg-red-500 hover:text-white rounded-xl transition-all"><i data-lucide="trash-2" class="w-4 h-4"></i></a>
                    </div>
                </div>
                <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100/50">
                    <p class="text-gray-600 font-light leading-relaxed italic text-base">
                        "<?php echo nl2br($m['message']); ?>"
                    </p>
                </div>
            </div>
            <?php endforeach; ?>
            
            <?php if(empty($messages)): ?>
                <div class="py-40 text-center opacity-30">
                    <i data-lucide="inbox" class="mx-auto w-16 h-16 mb-6 text-gray-300"></i>
                    <p class="uppercase tracking-[0.3em] font-extrabold text-[10px]">Mesaj kutunuz şu an boş.</p>
                </div>
            <?php endif; ?>
        </div>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
