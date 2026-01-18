-- Modernaİnşaat Veritabanı Yapısı (MySQL / XAMPP Uyumluluk)
-- DB Name: modernainsaat_db

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- 1. Settings
DROP TABLE IF EXISTS `settings`;
CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `siteName` varchar(255) DEFAULT 'Modernaİnşaat',
  `slogan` varchar(255) DEFAULT NULL,
  `logoLight` varchar(255) DEFAULT '/logo-light.png',
  `logoDark` varchar(255) DEFAULT '/logo-dark.png',
  `favicon` varchar(255) DEFAULT '/favicon.ico',
  `language` varchar(10) DEFAULT 'tr',
  `maintenanceMode` tinyint(1) DEFAULT 0,
  `copyrightText` varchar(255) DEFAULT NULL,
  `metaTitle` varchar(255) DEFAULT NULL,
  `metaDescription` text DEFAULT NULL,
  `metaKeywords` text DEFAULT NULL,
  `address` text DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `googleMapsIframe` text DEFAULT NULL,
  `whatsappNumber` varchar(20) DEFAULT NULL,
  `accentColor` varchar(20) DEFAULT '#c2a16d',
  `primaryColor` varchar(20) DEFAULT '#111827',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `settings` (`id`, `siteName`, `slogan`, `logoLight`, `logoDark`, `copyrightText`, `address`, `phone`, `email`, `metaDescription`, `whatsappNumber`) VALUES
(1, 'Modernaİnşaat', 'Geleceğin Yaşam Alanlarını İnşa Ediyoruz', 'uploads/moderna_light.png', 'uploads/moderna_dark.png', '© 2024 Modernaİnşaat. Tüm hakları saklıdır.', 'İstanbul, Türkiye', '+90 (212) 555 00 00', 'info@modernainsaat.com', 'Modernaİnşaat, modern mimari ve lüks yaşam alanları konusunda uzmanlaşmış bir inşaat firmasıdır.', '905320000000');

-- 2. Menu
DROP TABLE IF EXISTS `menu`;
CREATE TABLE `menu` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `link` varchar(255) NOT NULL,
  `order_num` int(11) DEFAULT 0,
  `isActive` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `menu` (`title`, `link`, `order_num`) VALUES 
('Ana Sayfa', 'index.php', 1),
('Hakkımızda', 'hakkimizda.php', 2),
('Hizmetler', 'hizmetler.php', 3),
('Projeler', 'projeler.php', 4),
('İletişim', 'iletisim.php', 5);

-- 3. Hero
DROP TABLE IF EXISTS `hero`;
CREATE TABLE `hero` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` text DEFAULT NULL,
  `buttonText` varchar(100) DEFAULT NULL,
  `buttonLink` varchar(255) DEFAULT NULL,
  `order_num` int(11) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `hero` (`title`, `subtitle`, `description`, `image`) VALUES
('Geleceğin Yaşam Alanlarını İnşa Ediyoruz', 'MODERN MİMARİ', 'Modernaİnşaat, estetik ve fonksiyonelliği bir araya getiren prestijli projeler üretir.', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070');

-- 4. Stats
DROP TABLE IF EXISTS `stats`;
CREATE TABLE `stats` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `icon` varchar(50) DEFAULT NULL,
  `number` varchar(50) DEFAULT NULL,
  `label` varchar(255) DEFAULT NULL,
  `order_num` int(11) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `stats` (`icon`, `number`, `label`, `order_num`) VALUES
('Award', '15+', 'Ödüllü Proje', 1),
('Users', '250+', 'Mutlu Aile', 2),
('Globe', '12', 'Farklı Ülke', 3),
('Zap', '24/7', 'Kesintisiz Destek', 4);

-- 5. About Section
DROP TABLE IF EXISTS `about_section`;
CREATE TABLE `about_section` (
  `id` int(11) NOT NULL DEFAULT 1,
  `title` varchar(255) DEFAULT NULL,
  `badge` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` text DEFAULT NULL,
  `cardTitle` varchar(255) DEFAULT NULL,
  `cardSubtitle` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `about_section` (`id`, `title`, `badge`, `description`, `image`) VALUES
(1, 'Vizyoner Mimari ve Sürdürülebilir Gelecek', 'HAKKIMIZDA', '15 yılı aşkın tecrübemizle, her bir tuğlada kaliteyi ve her bir çizgide modernizmi taşıyoruz. Modernaİnşaat olarak amacımız sadece binalar değil, içinde huzurla yaşayacağınız hikayeler inşa etmektir.', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070');

-- 6. Products
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `category` varchar(255) DEFAULT NULL,
  `status` varchar(100) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `area` varchar(100) DEFAULT NULL,
  `image` text DEFAULT NULL,
  `desc` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `products` (`name`, `category`, `status`, `location`, `area`, `image`, `desc`) VALUES
('Modern Loft İstanbul', 'Konut', 'Tamamlandı', 'İstanbul / Beşiktaş', '450 m²', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070', 'Şehrin kalbinde, modern ve ferah bir yaşam alanı.'),
('Sapphire Kuleleri', 'Rezidans', 'Devam Ediyor', 'Ankara / Çankaya', '1200 m²', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070', 'Geleceğin akıllı bina teknolojileriyle donatılmış rezidans projesi.'),
('Villa Aurora', 'Villa', 'Proje', 'İzmir / Çeşme', '320 m²', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070', 'Denize sıfır, minimalist ve doğayla iç içe bir yaşam.'),
('Moderna Business', 'Ofis', 'Tamamlandı', 'İstanbul / Levent', '8500 m²', 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069', 'Prestijli iş dünyası için tasarlanmış yüksek teknolojili ofis kompleksi.');

-- 7. Messages
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Users
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) DEFAULT 'admin123',
  `role` varchar(50) DEFAULT 'admin',
  `email` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `users` (`username`, `password`, `role`, `email`) VALUES
('admin', 'admin123', 'super_admin', 'admin@modernainsaat.com');

-- 9. Testimonials
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `role` varchar(100) DEFAULT NULL,
  `text` text DEFAULT NULL,
  `company` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `testimonials` (`name`, `role`, `text`) VALUES
('Ahmet Yılmaz', 'Villa Sahibi', 'Modernaİnşaat ile çalışmak muazzamdı. Hayalimdeki evi gerçeğe dönüştürdüler.'),
('Zeynep Demir', 'Mimar', 'Profesyonel yaklaşımları ve detaylara verdikleri önem takdire şayan.'),
('Caner Öz', 'Ortak', 'İş birliğimiz süresince gösterdikleri şeffaflık ve güven vericiydi.');

-- 10. CTA
DROP TABLE IF EXISTS `cta`;
CREATE TABLE `cta` (
  `id` int(11) NOT NULL DEFAULT 1,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `buttonText` varchar(100) DEFAULT NULL,
  `buttonLink` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `cta` (`id`, `title`, `description`, `buttonText`) VALUES
(1, 'Hayalinizi İnşa Edelim', 'Prestijli projelerimizde yerinizi almak veya özel projeniz için teklif almak için uzman ekibimizle görüşün.', 'İLETİŞİME GEÇİN');

-- 11. Services (Headless CMS)
DROP TABLE IF EXISTS `services`;
CREATE TABLE `services` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `icon` varchar(50) NOT NULL,
  `order_num` int(11) DEFAULT 0,
  `isActive` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `services` (`title`, `description`, `icon`, `order_num`) VALUES
('Konut ve Rezidans', 'Lüks yaşamın sınırlarını zorlayan, estetik ve konfor odaklı projeler.', 'building-2', 1),
('Mimari Tasarım', 'Sürece vizyon katan, modern ve sürdürülebilir tasarım çözümleri.', 'ruler', 2),
('İç Mimari', 'Mekanlara ruh katan, kişiselleştirilmiş dekorasyon ve uygulama.', 'paintbrush', 3);

-- 12. Processes (Headless CMS)
DROP TABLE IF EXISTS `processes`;
CREATE TABLE `processes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `icon` varchar(50) NOT NULL,
  `order_num` int(11) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `processes` (`title`, `description`, `icon`, `order_num`) VALUES
('Analiz & Keşif', 'İhtiyaçlarınızı ve arazi şartlarını en ince ayrıntısına kadar analiz ediyoruz.', 'Search', 1),
('Konsept Tasarım', 'Vizyonunuzu modern mimari çizgilerimizle harmanlayıp projelendiriyoruz.', 'PenTool', 2),
('Ugulama & İnşa', 'En yüksek mühendislik standartlarında inşaat sürecini başlatıyoruz.', 'Building2', 3),
('Anahtar Teslim', 'Hayalinizdeki alanı söz verdiğimiz sürede ve kalitede teslim ediyoruz.', 'Key', 4);

-- 13. Dynamic Content (Statik Metinlerin Yönetimi)
DROP TABLE IF EXISTS `dynamic_content`;
CREATE TABLE `dynamic_content` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `content_key` varchar(100) NOT NULL UNIQUE,
  `content_value` text NOT NULL,
  `page` varchar(50) DEFAULT 'global',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `dynamic_content` (`content_key`, `content_value`, `page`) VALUES
('home_services_subtitle', 'UZMANLIK ALANLARIMIZ', 'home'),
('home_services_title', 'Mimari <span class="italic font-light text-accent">Mükemmelik</span>', 'home'),
('home_portfolio_subtitle', 'PORTFOLYO', 'home'),
('home_portfolio_title', 'Tamamlanmış <br /><span class="italic font-light text-accent">İmza Projeler</span>', 'home'),
('home_process_subtitle', 'Süreçlerimiz', 'home'),
('home_process_title', 'Mükemmelliği Nasıl <span class="text-accent italic font-light">İnşa Ediyoruz?</span>', 'home'),
('home_process_desc', 'Her bir projemiz, ilk eskizden anahtar teslimine kadar uzman ekiplerimizce titizlikle takip edilir.', 'home'),
('home_testimonials_subtitle', 'Referanslar', 'home'),
('home_testimonials_title', 'Neden Bizi Seçiyorlar?', 'home'),
('about_hero_subtitle', 'KİMLİĞİMİZ', 'about'),
('about_hero_title', 'Geleceği <br /><span class="italic font-light text-accent">Tasarlıyoruz</span>', 'about'),
('projects_hero_subtitle', 'PROJELERİMİZ', 'projects'),
('projects_hero_title', 'Modern Yaşamın <br /><span class="italic font-light text-accent">İmzası</span>', 'projects');

-- 14. Team (Ekip Yönetimi)
DROP TABLE IF EXISTS `team`;
CREATE TABLE `team` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `role` varchar(100) NOT NULL,
  `image` text DEFAULT NULL,
  `order_num` int(11) DEFAULT 0,
  `isActive` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `team` (`name`, `role`, `image`, `order_num`) VALUES
('Ahmet Yılmaz', 'Genel Müdür', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974', 1),
('Selin Demir', 'Baş Mimar', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976', 2),
('Caner Özkan', 'Proje Müdürü', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070', 3);

COMMIT;
