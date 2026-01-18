@echo off
title Fabrika Web Platformu Baslatici
echo.
echo ===================================================
echo   FABRIKA CORP - PLATFORM BASLATILIYOR
echo ===================================================
echo.
echo 1. Veritabani (Backend) Baslatiliyor...
start "Backend API" cmd /k "npm run server"

echo 2. Admin Paneli (Yonetim) Baslatiliyor...
cd admin
start "Admin Paneli" cmd /k "npm run dev"
cd ..

echo 3. Ana Web Sitesi (Client) Baslatiliyor...
start "Ana Site" cmd /k "npm run dev"

echo.
echo ===================================================
echo   TUM SISTEMLER AKTIF
echo ===================================================
echo   - Ana Site: http://localhost:5173
echo   - Admin Paneli: http://localhost:5174
echo   - Backend API: http://localhost:3000
echo.
echo   Pencereleri kapatarak sistemi durdurabilirsiniz.
pause
