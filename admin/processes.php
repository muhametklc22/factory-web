<?php require_once 'auth.php'; ?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Süreç Yönetimi | Obsidian CMS</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background: #05080f; color: #94a3b8; }
        .glass-card { background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.03); border-radius: 2.5rem; transition: all 0.5s; }
        .glass-card:hover { border-color: rgba(194,161,109,0.3); background: rgba(30, 41, 59, 0.5); }
        .gold-gradient { background: linear-gradient(135deg, #c2a16d, #e5c78d); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-16">
        <div class="mb-20">
            <h2 class="text-4xl font-black text-white uppercase tracking-tighter">İnşaat<span class="text-accent italic font-light">Süreçleri</span></h2>
            <p class="text-slate-600 font-bold uppercase tracking-[0.3em] text-[10px] mt-2">Mükemmelliğe Giden Adımların Yönetimi</p>
        </div>

        <div class="space-y-8 max-w-5xl">
            <?php
            $processes = $db->query("SELECT * FROM processes ORDER BY order_num ASC")->fetchAll();
            foreach($processes as $index => $p):
            ?>
            <div class="glass-card p-10 flex items-center space-x-10 group relative overflow-hidden">
                <div class="absolute -right-20 -bottom-20 text-[10rem] font-black text-white/[0.02] group-hover:text-accent/[0.01] transition-colors pointer-events-none">0<?php echo $index + 1; ?></div>
                
                <div class="flex flex-col items-center">
                    <span class="text-accent font-black text-xs uppercase tracking-[0.2em] mb-4">Adım</span>
                    <div class="text-5xl font-black text-white/10 group-hover:text-accent transition-all duration-500 italic rotate-12 group-hover:rotate-0">0<?php echo $index + 1; ?></div>
                </div>

                <div class="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <i data-lucide="<?php echo $p['icon']; ?>" class="w-8 h-8"></i>
                </div>

                <div class="flex-1">
                    <h4 class="text-white text-xl font-black uppercase tracking-tight mb-2"><?php echo $p['title']; ?></h4>
                    <p class="text-slate-500 text-sm font-light leading-relaxed max-w-xl italic">"<?php echo $p['description']; ?>"</p>
                </div>

                <a href="process_edit.php?id=<?php echo $p['id']; ?>" class="w-14 h-14 flex items-center justify-center bg-white/5 hover:bg-accent hover:text-primary rounded-2xl transition-all shadow-xl shadow-accent/0 hover:shadow-accent/20">
                    <i data-lucide="edit" class="w-5 h-5"></i>
                </a>
            </div>
            <?php endforeach; ?>
        </div>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
