@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Modernaİnşaat - PHP Sunucu Kurulumu
color 0B

echo ===================================================
echo   MODERNA İNŞAAT - TAM OTOMATİK PHP KURULUMU
echo ===================================================
echo.

:: 1. XAMPP Yolunu Belirle
set "XAMPP_PATH="
for %%d in (C D E F G) do (
    if exist "%%d:\xampp" (
        set "XAMPP_PATH=%%d:\xampp"
        goto :found_xampp
    )
)

:ask_xampp
echo [UYARI] XAMPP otomatik bulunamadı.
set /p "XAMPP_PATH=Lütfen XAMPP klasör yolunu girin (Örn: C:\xampp): "
if not exist "!XAMPP_PATH!\htdocs" (
    echo [HATA] Geçersiz XAMPP yolu!
    goto :ask_xampp
)

:found_xampp
echo [BİLGİ] XAMPP Tespit Edildi: !XAMPP_PATH!
set "MYSQL_BIN=!XAMPP_PATH!\mysql\bin\mysql.exe"
set "HTDOCS=!XAMPP_PATH!\htdocs\moderna"

:: 2. MySQL Hazırlığı
echo.
set "M_PASS="
echo [SORU] MySQL root şifreniz var mı? (Şifre yoksa boş bırakıp Enter'a basın)
set /p M_PASS="Şifre: "

echo.
echo [1/3] Veritabanı yapılandırılıyor...
if "!M_PASS!"=="" (
    "!MYSQL_BIN!" -u root -e "CREATE DATABASE IF NOT EXISTS modernainsaat_db;"
    "!MYSQL_BIN!" -u root modernainsaat_db < database.sql
) else (
    "!MYSQL_BIN!" -u root -p"!M_PASS!" -e "CREATE DATABASE IF NOT EXISTS modernainsaat_db;"
    "!MYSQL_BIN!" -u root -p"!M_PASS!" modernainsaat_db < database.sql
)

if %errorlevel% neq 0 (
    echo [HATA] Veritabanı kurulumu başarısız! Lütfen XAMPP MySQL'in açık olduğundan emin olun.
    pause
    exit
)

:: 3. Dosya Taşıma
echo.
echo [2/3] Dosyalar sunucuya (htdocs) aktarılıyor...
if exist "!HTDOCS!" rmdir /s /q "!HTDOCS!"
mkdir "!HTDOCS!"

:: PHP Dosyalarını ve Klasörleri Kopyala
xcopy /y /i "index.php" "!HTDOCS!\"
xcopy /y /i "hakkimizda.php" "!HTDOCS!\"
xcopy /y /i "hizmetler.php" "!HTDOCS!\"
xcopy /y /i "projeler.php" "!HTDOCS!\"
xcopy /y /i "iletisim.php" "!HTDOCS!\"
xcopy /y /i "functions.php" "!HTDOCS!\"
xcopy /e /y /i "api" "!HTDOCS!\api"
xcopy /e /y /i "admin" "!HTDOCS!\admin"
xcopy /e /y /i "public" "!HTDOCS!\public"

:: Eskiden kalan React dosyalarını kopyalamıyoruz, sadece PHP sistemi gidiyor.
if not exist "!HTDOCS!\uploads" mkdir "!HTDOCS!\uploads"

:: 4. Tamamlama
echo.
echo [3/3] Kurulum başarıyla tamamlandı!
echo.
echo ===================================================
echo   SİSTEMİNİZ HAZIR!
echo ===================================================
echo.
echo   - Web Sitesi:    http://localhost/moderna
echo   - Yönetim Paneli: http://localhost/moderna/admin
echo.
echo [!] Lütfen XAMPP Apache ve MySQL servislerini açık tutun.
echo.
start http://localhost/moderna
pause
exit
