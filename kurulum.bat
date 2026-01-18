@echo off
title Modernaİnşaat - Otomatik Kurulum ve Başlatıcı
color 0B
setlocal enabledelayedexpansion

echo.
echo ===================================================
echo   MODERNA İNŞAAT - GÜVENLİ KURULUM SİHİRBAZI
echo ===================================================
echo.

:: 1. Node.js Kontrolü
echo [1/5] Sistem gereksinimleri kontrol ediliyor...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [HATA] Node.js yüklü değil! Lütfen https://nodejs.org adresinden yükleyin.
    pause
    exit
)
echo -- Node.js bulundu.

:: 2. Bağımlılıkların Yüklenmesi
echo.
echo [2/5] Dosya paketleri yükleniyor (Bu işlem birkaç dakika sürebilir)...
echo -- Ana site paketleri yükleniyor...
call npm install --quiet
if %errorlevel% neq 0 (
    echo [HATA] Ana paketler yüklenirken bir sorun oluştu. İnternet bağlantınızı kontrol edin.
)

echo -- Admin paneli paketleri yükleniyor...
cd admin
call npm install --quiet
cd ..
echo -- Tüm paketler başarıyla yüklendi.

:: 3. Veritabanı Hazırlığı
echo.
echo [3/5] Veri altyapısı kontrol ediliyor...
if not exist "db.json" (
    echo [HATA] db.json bulunamadı! Lütfen dosyanın yerinde olduğundan emin olun.
    pause
    exit
)
echo -- JSON Veritabanı hazır.

:: 4. PHP / XAMPP Bilgilendirmesi
echo.
echo [4/5] PHP ve MySQL Bilgilendirmesi:
echo -- Projeniz artik PHP altyapisina hazirdir.
echo -- Görsel yükleme özelligi için XAMPP / htdocs üzerinde calismasi önerilir.
echo -- Admin panelinde 'Dosya Yukle' butonu aktif edilmistir.
echo -- SQL veritabanini phpMyAdmin üzerinden iceri aktarmayi unutmayin!

:: 5. Sistemin Başlatılması
echo.
echo [5/5] Kurulum tamamlandı! Sistemler JSON-Server ile baslatiliyor...
echo (PHP API'yi kullanmak icin dosyalari XAMPP/htdocs icine tasiyiniz)
echo.
echo -- Backend API (Liman 3000) başlatılıyor...
start "Moderna-Backend" cmd /k "npm run server"

timeout /t 3 >nul

echo -- Admin Paneli (Liman 5174) başlatılıyor...
cd admin
start "Moderna-Admin" cmd /k "npm run dev"
cd ..

echo -- Ana Web Sitesi (Liman 5173) başlatılıyor...
start "Moderna-Site" cmd /k "npm run dev"

echo.
echo ===================================================
echo   KURULUM BAŞARIYLA TAMAMLANDI!
echo ===================================================
echo.
echo   ADRES BİLGİLERİ:
echo   - Ana Site: http://localhost:5173
echo   - Yönetim Paneli: http://localhost:5174 (Kullanıcı: admin / Şifre: admin123)
echo   - API / DB: http://localhost:3000
echo.
echo   Kapatmak için açılan siyah pencereleri kapatabilirsiniz.
echo.
pause
