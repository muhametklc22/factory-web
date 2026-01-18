@echo off
title Modernaİnşaat - Web Sitesi Başlatıcı
color 0E
echo.
echo ===================================================
echo   MODERNA İNŞAAT - WEB SİTESİ BAŞLATILIYOR
echo ===================================================
echo.

if not exist "node_modules\" (
    echo Gerekli paketler eksik, yükleniyor...
    call npm install
)

echo.
echo Sunucu başlatılıyor. Tarayıcınızda açmak için http://localhost:5173 adresine gidin.
echo.
echo Durdurmak için bu pencereyi kapatın veya CTRL+C yapın.
echo.
call npm run dev
pause
