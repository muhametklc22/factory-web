@echo off
title Modernaİnşaat - Sistem Başlatıcı
color 0B
echo.
echo ===================================================
echo   MODERNA İNŞAAT - PLATFORM SİSTEMİ BAŞLATILIYOR
echo ===================================================
echo.

echo [1/4] Bağımlılıklar kontrol ediliyor...
if not exist "node_modules\" (
    echo Ana paketler eksik, yükleniyor...
    call npm install
)
if not exist "admin\node_modules\" (
    echo Admin paketleri eksik, yükleniyor...
    pushd admin
    call npm install
    popd
)

echo.
echo [2/4] Veritabanı (Backend) Başlatılıyor...
start "Backend API" cmd /k "npm run server"

echo.
echo [3/4] Admin Paneli (Yönetim) Başlatılıyor...
cd admin
start "Admin Paneli" cmd /k "npm run dev"
cd ..

echo.
echo [4/4] Ana Web Sitesi (Client) Başlatılıyor...
start "Ana Site" cmd /k "npm run dev"

echo.
echo ===================================================
echo   TÜM SİSTEMLER AKTİF!
echo ===================================================
echo.
echo   - Ana Site: http://localhost:5173
echo   - Admin Paneli: http://localhost:5174
echo   - Backend API: http://localhost:3000
echo.
echo   DURDURMAK İÇİN: Pencereleri kapatmanız yeterlidir.
echo.
pause
