@echo off
title Fabrika Web Sitesi Baslatici
echo.
echo FabrikaCorp Web Sitesi Baslatiliyor...
echo.
echo Gerekli paketler kontrol ediliyor...
call npm install
echo.
echo Sunucu baslatiliyor. Tarayiciniz otomatik acilacak...
echo Durdurmak icin bu pencereyi kapatin veya CTRL+C yapin.
echo.
call npm run dev -- --open
pause
