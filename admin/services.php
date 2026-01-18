<?php require_once 'auth.php'; ?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Hizmetler - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .service-card { background: #ffffff; border: 1px solid #f1f5f9; border-radius: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.02); transition: all 0.3s ease; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 10px 40px rgba(0,0,0,0.04); border-color: #c2a16d; }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="mb-12">
            <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Hizmet <span class="text-accent italic font-light lowercase font-serif">Portfolyosu</span></h2>
            <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Uzmanlık Alanlarınızı Buradan Düzenleyin</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php
            $services = $db->query("SELECT * FROM services ORDER BY order_num ASC")->fetchAll();
            foreach($services as $s):
            ?>
            <div class="service-card p-10 relative group">
                <div class="absolute top-8 right-8 text-gray-50 font-black text-6xl group-hover:text-accent/5 transition-colors">0<?php echo $s['order_num']; ?></div>
                <div class="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:accent-bg group-hover:text-white transition-all duration-300">
                    <i data-lucide="<?php echo $s['icon']; ?>" class="w-7 h-7"></i>
                </div>
                <h3 class="text-xl font-extrabold text-gray-900 uppercase tracking-tight mb-4"><?php echo $s['title']; ?></h3>
                <p class="text-gray-400 font-light leading-relaxed mb-8 uppercase text-[10px] tracking-widest line-clamp-3 italic">"<?php echo $s['description']; ?>"</p>
                <div class="flex justify-between items-center pt-8 border-t border-gray-50">
                    <span class="flex items-center space-x-2 text-[9px] font-black tracking-[0.2em] <?php echo $s['isActive'] ? 'text-emerald-500' : 'text-red-400'; ?> uppercase">
                         <span class="w-1.5 h-1.5 rounded-full bg-current"></span>
                         <span><?php echo $s['isActive'] ? 'Yayında' : 'Yayında Değil'; ?></span>
                    </span>
                    <a href="service_edit.php?id=<?php echo $s['id']; ?>" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-accent hover:text-white rounded-xl transition-all">
                        <i data-lucide="edit-3" class="w-4 h-4"></i>
                    </a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
