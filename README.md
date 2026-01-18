# 🏗️ Moderna İnşaat - Full Headless CMS & Kurumsal Web Sitesi

Modernaİnşaat, modern mimari ve inşaat projeleri için geliştirilmiş, **Tam Yönetilebilir (Headless CMS)** mimariye sahip, premium bir kurumsal web sitesi projesidir. PHP tabanlı güçlü admin paneli sayesinde sitenin içeriği, görselleri, menüleri ve teknik ayarları tek bir merkezden, kod bilgisi gerekmeden yönetilebilir.

![image](https://i.ibb.co/vzG7M7R/moderna-light.png)

## ✨ Öne Çıkan Özellikler

*   **🛠️ Full Headless CMS:** Sitedeki her metin, başlık, istatistik ve görsel veritabanı üzerinden yönetilir. Front-end tamamen dinamiktir.
*   **💎 Premium Tasarım:** "Moderna Clean" estetiğiyle (Light mode, cam efekti, Outfit fontu) üst segment bir kullanıcı deneyimi.
*   **📱 Akıllı WhatsApp Entegrasyonu:** Admin panelinden tek tıkla yönetilebilen yüzen WhatsApp destek butonu.
*   **🗺️ Google Maps Entegrasyonu:** İletişim sayfasında dinamik, admin panelinden kodu değiştirilebilir harita alanı.
*   **🖼️ Hibrit Medya Yönetimi:** Görsel yükleyici (Upload) veya doğrudan URL girişi ile esnek medya yönetimi.
*   **📊 Gelişmiş İstatistik Paneli:** Dashboard üzerinden site trafiği ve genel verilerin takibi.
*   **✉️ Dinamik Mesaj Sistemi:** İletişim formundan gelen mesajların admin panelinde listelenmesi ve yönetilmesi.
*   **🚀 Performans Odaklı:** Lenis Smooth Scroll ve AOS (Animate On Scroll) ile akıcı ve modern animasyonlar.

## 🛠️ Kullanılan Teknolojiler

*   **Backend:** PHP 8.x, MySQL (PDO)
*   **Frontend:** HTML5, CSS3, Tailwind CSS, Vanilla JavaScript
*   **Kütüphaneler:** Lucide Icons, AOS Animations, Lenis Scroll
*   **UI/UX:** Moderna Clean Design System

## 🚀 Kurulum Adımları

Projeyi kendi ortamınızda (XAMPP/WAMP/MAMP) çalıştırmak için şu adımları izleyin:

### 1. Dosyaları Hazırlayın
Projeyi `htdocs` (veya sunucunuzun public klasörü) içine klonlayın veya kopyalayın.

### 2. Veritabanı Kurulumu
1. `localhost/phpmyadmin` adresine gidin.
2. `modernainsaat_db` adında yeni bir veritabanı oluşturun.
3. Proje klasöründeki `database.sql` dosyasını içe aktarın (Import).

### 3. Bağlantı Ayarları
`api/connect.php` dosyasını açarak veritabanı kullanıcı adınızı ve şifrenizi kontrol edin (Varsayılan: `root` / şifresiz).

### 4. Kurulum Scriptini Çalıştırın (Opsiyonel)
Terminal üzerinden `sistemi_kur_ve_baslat.bat` dosyasını çalıştırarak veritabanı tablolarının otomatik kontrol edilmesini sağlayabilirsiniz.

### 5. Admin Paneli Girişi
*   **URL:** `localhost/proje_klasoru/admin`
*   **Kullanıcı Adı:** `admin` (veya veritabanında tanımlı kullanıcı)
*   **Şifre:** `123456` (veya veritabanında tanımlı şifre)

## 📁 Proje Yapısı
```text
/admin       -> CMS Yönetim Paneli (Moderna Clean UI)
/api         -> Veritabanı ve API servisleri
/uploads     -> Yüklenen görsellerin depolandığı alan
/assets      -> Statik CSS ve JS dosyaları (AOS, Lucide vb.)
index.php    -> Ana sayfa
functions.php-> Header/Footer ve çekirdek fonksiyonlar
```

## 🤝 Katkıda Bulunma
Bu projeyi geliştirmek isterseniz lütfen bir branch açın ve pull request gönderin. Her türlü katkıya açığız!

---

**Designed & Developed with Passion** 🏛️✨
