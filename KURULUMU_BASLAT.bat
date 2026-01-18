@echo off
setlocal enabledelayedexpansion
title Modernaİnşaat Kurulum Başlatıcı
color 0B

echo ===================================================
echo   MODERNA İNŞAAT - KURULUM BAŞLATILIYOR
echo ===================================================
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sistemi_kur_ve_baslat.ps1"

if %errorlevel% neq 0 (
    echo.
    echo [HATA] Bir sorun oluştu. Detaylar yukarıdadır.
    pause
)
pause
