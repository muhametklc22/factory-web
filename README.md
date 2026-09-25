# Karadeniz Fındık — Fabrika Web Sitesi + Admin Paneli

Gerçek fındık görselleriyle çok sayfalı kurumsal site, fabrika süreci animasyonu ve JSON tabanlı admin paneli.

## Çalıştırma
```bash
python3 server.py   # http://localhost:4174
```
Ek bağımlılık yok (Python 3 standart kütüphanesi).

## Admin
`/admin.html` — kullanıcı: `admin`, şifre: `findik2024` (panelden değiştirilebilir)

## Yapı
- `index.html, uretim.html, urunler.html, kalite.html, hakkimizda.html, iletisim.html, haberler.html, galeri.html, siparis-takip.html` — site sayfaları
- `admin.html / admin.js / admin.css` — yönetim paneli
- `server.py` — statik sunucu + `/api/*` JSON API
- `data/db.json` — veriler (ürün, haber, SSS, fiyat, sipariş, mesaj, ayarlar)
- `animation.js / animation.css` — fabrika süreci animasyonu
- `assets/` — görseller
