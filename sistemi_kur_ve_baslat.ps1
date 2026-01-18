# Modernaİnşaat - Akıllı Kurulum Sihirbazı (PowerShell)
# ---------------------------------------------------

# Karakter bozulmasını önlemek için Çıktı Kodlamasını UTF8 yap
$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::InputEncoding = [System.Text.Encoding]::UTF8

$ErrorActionPreference = "Continue"
$Host.UI.RawUI.WindowTitle = "Modernaİnşaat - Güvenli Kurulum Platformu"

function Show-Welcome {
    Clear-Host
    Write-Host "===================================================" -ForegroundColor Cyan
    Write-Host "   MODERNA İNŞAAT - GÜVENLİ KURULUM SİHİRBAZI" -ForegroundColor Cyan
    Write-Host "===================================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "[BİLGİ] Lütfen XAMPP Kontrol Paneli'ni açın ve" -ForegroundColor Yellow
    Write-Host "        MySQL servisini (Start) başlatın." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Devam etmek için Enter'a basın..."
}

function Get-MySQLPath {
    Write-Host "`nHangi veritabanı altyapısını kullanıyorsunuz?" -ForegroundColor Green
    Write-Host "[1] XAMPP (Otomatik tara: C, D, E, F)"
    Write-Host "[2] XAMPP (Farklı Bir Klasörde - Görsel Seçici)"
    Write-Host "[3] Standart MySQL (Sistem Yolunda yüklü)"
    
    $choice = Read-Host "Seçiminizi yapın (1-3)"
    
    switch ($choice) {
        "1" {
            foreach ($drive in "C", "D", "E", "F", "G") {
                $path = "$drive`:\xampp\mysql\bin\mysql.exe"
                if (Test-Path $path) { return $path }
            }
            Write-Host "[HATA] XAMPP otomatik bulunamadı. Lütfen 2. seçeneği deneyin." -ForegroundColor Red
            return Get-MySQLPath
        }
        "2" {
            Add-Type -AssemblyName System.Windows.Forms
            $browser = New-Object System.Windows.Forms.FolderBrowserDialog
            $browser.Description = "Lütfen XAMPP ana klasörünü seçin (Örn: C:\xampp)"
            if ($browser.ShowDialog() -eq "OK") {
                $path = Join-Path $browser.SelectedPath "mysql\bin\mysql.exe"
                if (Test-Path $path) { return $path }
                Write-Host "[HATA] Seçilen klasörde mysql.exe bulunamadı!" -ForegroundColor Red
            }
            return Get-MySQLPath
        }
        "3" {
            return "mysql"
        }
        Default {
            Write-Host "Geçersiz seçim!" -ForegroundColor Red
            return Get-MySQLPath
        }
    }
}

try {
    Show-Welcome
    $mysql = Get-MySQLPath
    Write-Host "`n-- MySQL Aracı belirlendi: $mysql" -ForegroundColor Green
    
    $pass = Read-Host "`nMySQL root şifreniz (Yoksa boş geçin)"
    
    # Veritabanı Oluşturma
    Write-Host "`n[1/3] Veritabanı hazırlanıyor..." -ForegroundColor Cyan
    $dbCmd = "CREATE DATABASE IF NOT EXISTS modernainsaat_db;"
    if ([string]::IsNullOrWhiteSpace($pass)) {
        & $mysql -u root -e $dbCmd
    }
    else {
        & $mysql -u root "-p$pass" -e $dbCmd
    }
    
    # Veri Aktarımı
    Write-Host "[2/3] Veriler aktarılıyor..." -ForegroundColor Cyan
    $reset = Read-Host "Mevcut veriler silinip sıfırdan kurulsun mu? (E/H) [Varsayılan: E]"
    if ($reset -ne "H" -and $reset -ne "h") {
        Write-Host "-- Veriler içeri aktarılıyor, lütfen bekleyin..." -ForegroundColor Yellow
        if ([string]::IsNullOrWhiteSpace($pass)) {
            $cmd = "Get-Content -Path 'database.sql' -Raw | & '$mysql' -u root modernainsaat_db"
            Invoke-Expression $cmd
        }
        else {
            $cmd = "Get-Content -Path 'database.sql' -Raw | & '$mysql' -u root '-p$pass' modernainsaat_db"
            Invoke-Expression $cmd
        }
        Write-Host "-- Veri aktarımı tamamlandı." -ForegroundColor Green
    }
    
    # Sunucuda Çalıştırma Hazırlığı (Build ve Taşıma)
    Write-Host "`n[3/3] Sunucu modu hazırlıkları..." -ForegroundColor Cyan
    Write-Host "Sitenin apache/php üzerinden çalışması için dosyalar hazır..." -ForegroundColor Magenta

    # Bağımlılıklar
    if (!(Test-Path "node_modules")) {
        Write-Host "-- Paketler kontrol ediliyor..."
        npm install --quiet
    }
    
    # Başlatma
    Write-Host "`nSistemler başlatılıyor..." -ForegroundColor Green
    Write-Host "[BILGI] Artık API PHP üzerinden çalışacak." -ForegroundColor White
    
    Start-Process cmd -ArgumentList "/k npm run server" -WindowStyle Normal
    Start-Sleep -Seconds 2
    
    Start-Process cmd -ArgumentList "/k cd admin && npm run dev" -WindowStyle Normal
    Start-Process cmd -ArgumentList "/k npm run dev" -WindowStyle Normal
    
    Write-Host "`n===================================================" -ForegroundColor Green
    Write-Host "   KURULUM BAŞARIYLA TAMAMLANDI!" -ForegroundColor Green
    Write-Host "   - Site: http://localhost:5173"
    Write-Host "   - Admin: http://localhost:5174"
    Write-Host "   - PHP API: Aktif"
    Write-Host "===================================================" -ForegroundColor Green
    Write-Host "`nBu pencereyi kapatabilirsiniz."
    Read-Host "Çıkmak için Enter..."

}
catch {
    Write-Host "`n[HATA] Bir sorun oluştu!" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Yellow
    Read-Host "Kapatmak için Enter..."
}
