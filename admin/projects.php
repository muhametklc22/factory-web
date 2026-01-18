<?php require_once 'auth.php'; ?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projeler - Moderna Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; color: #334155; }
        .accent-bg { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="flex">
    <?php include 'sidebar.php'; ?>
    <main class="flex-1 p-12">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
                <h2 class="text-4xl font-extrabold text-[#1a1a1a] tracking-tight">Proje <span class="text-accent italic font-light lowercase font-serif">Arşivi</span></h2>
                <p class="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Mekansal Portfolyonuzun Yönetimi</p>
            </div>
            <a href="project_add.php" class="accent-bg text-white px-8 py-4 rounded-2xl font-extrabold text-[10px] tracking-[0.2em] uppercase hover:shadow-2xl hover:shadow-accent/20 transition-all flex items-center space-x-3 shadow-xl shadow-accent/10">
                <i data-lucide="plus-circle" class="w-4 h-4"></i>
                <span>YENİ PROJE EKLE</span>
            </a>
        </div>

        <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
            <table class="w-full text-left">
                <thead>
                    <tr class="text-gray-400 uppercase text-[9px] font-bold tracking-[0.2em] bg-gray-50/50">
                        <th class="p-8">PROJE ADI & ÖNİZLEME</th>
                        <th class="p-8">LOKASYON</th>
                        <th class="p-8">KATEGORİ</th>
                        <th class="p-8">DURUM</th>
                        <th class="p-8 text-right">AKSİYONLAR</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-50">
                    <?php
                    $projects = $db->query("SELECT * FROM products ORDER BY id DESC")->fetchAll();
                    foreach ($projects as $p):
                    ?>
                    <tr class="hover:bg-gray-50/50 transition-colors group">
                        <td class="p-8">
                            <div class="flex items-center space-x-5">
                                <div class="w-20 h-14 rounded-xl overflow-hidden shadow-md border border-gray-100 flex-shrink-0">
                                    <img src="<?php echo $p['image']; ?>" class="w-full h-full object-cover">
                                </div>
                                <div>
                                    <h4 class="text-gray-900 font-extrabold uppercase tracking-tight text-base"><?php echo $p['name']; ?></h4>
                                    <span class="text-[9px] text-gray-400 font-bold uppercase tracking-widest italic opacity-60">ID #<?php echo $p['id']; ?></span>
                                </div>
                            </div>
                        </td>
                        <td class="p-8">
                            <span class="text-gray-600 font-bold text-xs uppercase tracking-tight"><?php echo $p['location']; ?></span>
                        </td>
                        <td class="p-8">
                            <span class="px-3 py-1 bg-gray-100 text-gray-500 text-[9px] font-bold uppercase tracking-widest rounded-lg">
                                <?php echo $p['category']; ?>
                            </span>
                        </td>
                        <td class="p-8">
                            <?php $isDone = $p['status'] == 'Tamamlandı'; ?>
                            <span class="inline-flex items-center space-x-2 text-[9px] font-black uppercase tracking-widest <?php echo $isDone ? 'text-emerald-500' : 'text-blue-500'; ?>">
                                <span class="w-1.5 h-1.5 rounded-full bg-current <?php echo !$isDone ? 'animate-pulse' : ''; ?>"></span>
                                <span><?php echo $p['status']; ?></span>
                            </span>
                        </td>
                        <td class="p-8 text-right">
                            <div class="flex justify-end space-x-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                <a href="project_edit.php?id=<?php echo $p['id']; ?>" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-accent hover:text-white rounded-xl transition-all"><i data-lucide="edit-3" class="w-4 h-4"></i></a>
                                <a href="project_delete.php?id=<?php echo $p['id']; ?>" onclick="return confirm('Projeyi silmek istediğinize emin misiniz?')" class="w-10 h-10 flex items-center justify-center bg-red-50 hover:bg-red-500 hover:text-white text-red-400 rounded-xl transition-all"><i data-lucide="trash-2" class="w-4 h-4"></i></a>
                            </div>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </main>
    <script>lucide.createIcons();</script>
</body>
</html>
