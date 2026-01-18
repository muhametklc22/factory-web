<?php
session_start();
require_once '../api/connect.php';

if (isset($_SESSION['admin_logged_in'])) {
    header("Location: index.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];

    $stmt = $db->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
    $stmt->execute([$username, $password]);
    $user = $stmt->fetch();

    if ($user) {
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_user'] = $user['username'];
        header("Location: index.php");
        exit;
    } else {
        $error = "Giriş başarısız. Bilgilerinizi kontrol edin.";
    }
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moderna Admin - Giriş</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; background-color: #f8fafc; }
        .modern-shadow { box-shadow: 0 10px 50px -12px rgba(0, 0, 0, 0.05); }
        .accent-gradient { background: linear-gradient(135deg, #c2a16d 0%, #a88a58 100%); }
    </style>
</head>
<body class="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]">
    <div class="max-w-md w-full bg-white rounded-[2rem] modern-shadow p-12 relative border border-gray-100">
        <div class="text-center mb-10">
            <div class="w-20 h-20 accent-gradient rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-accent/20">
                <span class="text-white text-4xl font-extrabold italic">M</span>
            </div>
            <h1 class="text-3xl font-extrabold text-[#1a1a1a] tracking-tight uppercase">Moderna<span class="text-accent font-light italic">Admin</span></h1>
            <p class="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase mt-3">Yönetim Paneline Hoş Geldiniz</p>
        </div>

        <?php if(isset($error)): ?>
            <div class="bg-red-50/50 border border-red-100 text-red-500 text-xs font-bold p-4 rounded-xl mb-8 text-center uppercase tracking-wider">
                <?php echo $error; ?>
            </div>
        <?php endif; ?>

        <form method="POST" class="space-y-6">
            <div class="space-y-2">
                <label class="block text-gray-500 text-[10px] font-black uppercase tracking-widest pl-2">Yönetici Adı</label>
                <input type="text" name="username" class="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 text-gray-900 placeholder-gray-300 focus:border-accent/40 focus:bg-white outline-none transition-all duration-300" placeholder="Kullanıcı adınız..." required>
            </div>
            <div class="space-y-2">
                <label class="block text-gray-500 text-[10px] font-black uppercase tracking-widest pl-2">Güvenlik Parolası</label>
                <input type="password" name="password" class="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 text-gray-900 placeholder-gray-300 focus:border-accent/40 focus:bg-white outline-none transition-all duration-300" placeholder="••••••••" required>
            </div>
            <button type="submit" class="w-full accent-gradient text-white font-extrabold text-xs tracking-[0.3em] py-5 rounded-2xl hover:shadow-2xl hover:shadow-accent/30 active:scale-[0.98] transition-all uppercase">
                SİSTEME GİRİŞ YAP
            </button>
        </form>
        
        <div class="mt-12 text-center">
            <p class="text-gray-300 text-[9px] font-bold tracking-widest uppercase italic">&copy; 2024 Modernaİnşaat Enterprise</p>
        </div>
    </div>
</body>
</html>
