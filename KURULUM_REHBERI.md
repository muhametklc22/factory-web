# Modernaİnşaat - Kurulum ve Kullanım Rehberi

Bu proje, modern bir inşaat firması için hazırlanmış, yönetim panelli ve dinamik içerikli bir web platformudur.

## 🚀 Hızlı Başlangıç (Otomatik)

Proje klasöründeki `kurulum.bat` dosyasına çift tıklayın. Bu dosya şunları yapacaktır:
1. Gerekli tüm yazılım paketlerini (`npm install`) otomatik yükler.
2. Veritabanı sunucusunu başlatır.
3. Yönetim panelini ve web sitesini tarayıcınızda açar.

---

## 🐘 XAMPP ile Kullanım (SQL)

Eğer projeyi XAMPP/MySQL altyapısına taşımak veya verileri SQL olarak saklamak isterseniz:

1. **XAMPP Kontrol Paneli**'ni açın ve **Apache** ile **MySQL**'i başlatın.
2. Tarayıcıdan `http://localhost/phpmyadmin` adresine gidin.
3. `modernainsaat_db` adında yeni bir veritabanı oluşturun.
4. **İçe Aktar (Import)** sekmesine tıklayın ve proje klasöründeki `database.sql` dosyasını seçip gönderin.
5. Verileriniz artık SQL tablosunda hazırdır.

> [!NOTE]
> Mevcut React uygulaması `db.json` üzerinden çalışmaktadır. SQL veritabanını tam entegre etmek için bir API katmanı (PHP veya Node.js Express) eklemeniz gerekebilir.

---

## 🛠️ Manuel Başlatma

Eğer komut satırı kullanmak isterseniz:

1. **Veritabanı:** `npm run server` (Liman 3000)
2. **Admin Paneli:** `cd admin` -> `npm run dev` (Liman 5174)
3. **Web Sitesi:** `npm run dev` (Liman 5173)

## 🔑 Yönetici Bilgileri
- **Giriş Adresi:** `http://localhost:5174/login`
- **Kullanıcı Adı:** `admin`
- **Şifre:** `admin123`

---
*Hazırlayan: Modernaİnşaat Teknoloji Ekibi*
