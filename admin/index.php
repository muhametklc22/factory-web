<?php require_once 'auth.php'; ?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .stat-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.02); transition: all 0.3s ease; }
        .stat-card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.04); }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <?php
        $totalProjects = $db->query("SELECT COUNT(*) FROM products")->fetchColumn();
        $totalMessages = $db->query("SELECT COUNT(*) FROM messages")->fetchColumn();
        $lastMessages = $db->query("SELECT * FROM messages ORDER BY id DESC LIMIT 5")->fetchAll();
        ?>
        
        <header class="flex justify-between items-center mb-12">
            <div>
                <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Hoş Geldiniz, <span class="text-accent italic font-light lowercase font-serif"><?php echo $_SESSION['admin_user']; ?></span></h2>
                <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Sisteminize Genel Bir Bakış</p>
            </div>
            <div class="flex items-center space-x-5">
                <div class="hidden md:flex flex-col text-right">
                    <span class="text-gray-900 font-bold text-sm tracking-tight uppercase">Yönetici Paneli</span>
                    <span class="text-accent text-[9px] font-black uppercase tracking-widest italic">Çevrimiçi</span>
                </div>
                <div class="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                    <i data-lucide="user" class="text-gray-400 w-5 h-5"></i>
                </div>
            </div>
        </header>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div class="stat-card p-10 flex items-center space-x-7">
                <div class="w-16 h-16 accent-bg rounded-2xl flex items-center justify-center shadow-lg shadow-accent/10">
                    <i data-lucide="building-2" class="text-white w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-3xl font-extrabold text-gray-900"><?php echo $totalProjects; ?></h4>
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mt-1">Toplam Proje</p>
                </div>
            </div>
            <div class="stat-card p-10 flex items-center space-x-7">
                <div class="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/10">
                    <i data-lucide="mail" class="text-white w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-3xl font-extrabold text-gray-900"><?php echo $totalMessages; ?></h4>
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mt-1">Gelen Mesaj</p>
                </div>
            </div>
            <div class="stat-card p-10 flex items-center space-x-7">
                <div class="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10">
                    <i data-lucide="activity" class="text-white w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-3xl font-extrabold text-emerald-600 uppercase">AKTİF</h4>
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mt-1">Sistem Durumu</p>
                </div>
            </div>
        </div>

        <!-- Recent Activity Table -->
        <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
            <div class="p-8 border-b border-gray-50 flex justify-between items-center">
                <h3 class="font-extrabold text-[#1a1a1a] uppercase tracking-widest text-xs flex items-center">
                    <i data-lucide="history" class="w-4 h-4 mr-3 text-accent"></i> SON GELEN MESAJLAR
                </h3>
                <a href="messages.php" class="text-[10px] font-bold text-accent hover:text-[#a88a58] transition-colors uppercase tracking-widest italic">Tümünü İncele</a>
            </div>
            <div class="p-4">
                <table class="w-full text-left">
                    <thead>
                        <tr class="text-gray-400 uppercase text-[9px] font-bold tracking-[0.2em]">
                            <th class="p-6">Müşteri</th>
                            <th class="p-6">E-Posta Adresi</th>
                            <th class="p-6">İletişim Tarihi</th>
                            <th class="p-6 text-right">Aksiyon</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-50">
                        <?php foreach($lastMessages as $msg): ?>
                        <tr class="hover:bg-gray-50 transition-colors group">
                            <td class="p-6">
                                <div class="flex items-center space-x-4">
                                    <div class="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center text-accent font-extrabold text-xs uppercase">
                                        <?php echo substr($msg['name'], 0, 1); ?>
                                    </div>
                                    <span class="text-gray-900 font-bold text-sm tracking-tight uppercase"><?php echo $msg['name']; ?></span>
                                </div>
                            </td>
                            <td class="p-6 text-gray-500 text-xs italic font-medium"><?php echo $msg['email']; ?></td>
                            <td class="p-6 text-gray-400 text-[10px] font-bold"><?php echo date('d.m.Y H:i', strtotime($msg['created_at'])); ?></td>
                            <td class="p-6 text-right">
                                <a href="messages.php" class="inline-flex items-center space-x-2 text-accent bg-accent/5 px-4 py-2 rounded-xl hover:bg-accent hover:text-white transition-all text-[9px] font-black tracking-widest uppercase">
                                    <span>DETAY</span>
                                    <i data-lucide="chevron-right" class="w-3 h-3"></i>
                                </a>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                        <?php if(empty($lastMessages)): ?>
                        <tr><td colspan="4" class="p-20 text-center text-gray-300 italic uppercase tracking-[0.3em] text-[10px] font-bold">Henüz bir kayıt bulunmuyor.</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </main>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
