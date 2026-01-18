<?php
$currentPage = basename($_SERVER['PHP_SELF']);
?>
<style>
    .sidebar-clean { background: #ffffff; border-right: 1px solid #f1f5f9; box-shadow: 10px 0 50px rgba(0,0,0,0.02); }
    .nav-item-active { background: #f8fafc; color: #c2a16d; box-shadow: inset 4px 0 0 #c2a16d; }
    .nav-link-hover:hover { background: #f8fafc; color: #1a1a1a; }
</style>

<!-- Sidebar -->
<aside class="w-72 min-h-screen sidebar-clean p-8 flex flex-col fixed h-full overflow-y-auto z-50">
    <div class="flex items-center space-x-3 mb-12 px-4">
        <div class="w-10 h-10 bg-gradient-to-br from-[#c2a16d] to-[#a88a58] rounded-xl flex items-center justify-center shadow-lg shadow-accent/20">
            <span class="text-white font-extrabold text-xl italic leading-none">M</span>
        </div>
        <div>
            <h1 class="text-[#1a1a1a] text-lg font-extrabold tracking-tighter uppercase leading-none">MODERNA</h1>
            <span class="text-accent text-[8px] font-bold tracking-[0.3em] uppercase opacity-60 italic">Yönetim Paneli</span>
        </div>
    </div>

    <nav class="space-y-1 flex-1 pb-20">
        <div class="text-gray-400 text-[9px] font-black tracking-[0.3em] uppercase mb-4 px-4 opacity-50">ANA YÖNETİM</div>
        
        <a href="index.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'index.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="grid-3x3" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Dashboard</span>
        </a>

        <a href="hero.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'hero.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="layout-template" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Banner (Hero)</span>
        </a>

        <a href="projects.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo ($currentPage == 'projects.php' || $currentPage == 'project_edit.php' || $currentPage == 'project_add.php') ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="building" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Projeler</span>
        </a>

        <a href="services.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo ($currentPage == 'services.php' || $currentPage == 'service_edit.php') ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="briefcase" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Hizmetler</span>
        </a>

        <div class="text-gray-400 text-[9px] font-black tracking-[0.3em] uppercase mt-8 mb-4 px-4 opacity-50">CMS ÖZELLİKLERİ</div>

        <a href="menu.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'menu.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="menu" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Menü Yönetimi</span>
        </a>

        <a href="content.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'content.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="file-text" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Dinamik Metinler</span>
        </a>

        <a href="stats.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'stats.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="bar-chart-3" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">İstatistikler</span>
        </a>

        <a href="processes.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'processes.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="layers" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Süreç Adımları</span>
        </a>

        <a href="team.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo ($currentPage == 'team.php' || $currentPage == 'team_add.php' || $currentPage == 'team_edit.php') ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="users" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Ekip Yönetimi</span>
        </a>

        <a href="about.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'about.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="info" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Hakkımızda Blk.</span>
        </a>

        <a href="cta.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'cta.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="zap" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">CTA Alanı</span>
        </a>

        <a href="testimonials.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'testimonials.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="message-square" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Referanslar</span>
        </a>

        <div class="text-gray-400 text-[9px] font-black tracking-[0.3em] uppercase mt-8 mb-4 px-4 opacity-50">SİSTEM</div>

        <a href="messages.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'messages.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="mail" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase flex-1">Mesajlar</span>
            <span class="w-2 h-2 rounded-full bg-red-500 shadow-lg shadow-red-500/20"></span>
        </a>

        <a href="settings.php" class="nav-link-hover flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-300 <?php echo $currentPage == 'settings.php' ? 'nav-item-active' : 'text-gray-500'; ?>">
            <i data-lucide="settings" class="w-4.5 h-4.5"></i>
            <span class="font-bold text-[10px] tracking-widest uppercase">Genel Ayarlar</span>
        </a>
    </nav>

    <div class="mt-auto pt-8 border-t border-gray-50">
        <a href="logout.php" class="flex items-center space-x-4 p-4 rounded-xl text-red-400 hover:bg-red-50 transition-all font-bold text-[10px] tracking-widest uppercase">
            <i data-lucide="log-out" class="w-4.5 h-4.5"></i>
            <span>GÜVENLİ ÇIKIŞ</span>
        </a>
    </div>
</aside>
<div class="ml-72 w-full min-h-screen bg-[#f8fafc]"> <!-- Content Wrapper -->
