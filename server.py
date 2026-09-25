#!/usr/bin/env python3
"""Karadeniz Fındık public site and admin API.

The application deliberately uses only Python's standard library so it can be
run on a small hosting instance with ``python3 server.py``.
"""
from __future__ import annotations

import base64
import hashlib
import json
import mimetypes
import os
import secrets
import threading
import uuid
from datetime import date, datetime, timedelta
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "data" / "db.json"
UPLOAD_DIR = ROOT / "assets" / "uploads"
PORT = 4174
LOCK = threading.Lock()
SESSIONS: dict[str, str] = {}


def now() -> str:
    return datetime.now().isoformat(timespec="seconds")


def uid(prefix: str = "") -> str:
    return prefix + uuid.uuid4().hex[:10]


def password_hash(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def next_harvest() -> str:
    year = date.today().year
    candidate = date(year, 8, 15)
    if candidate <= date.today():
        candidate = date(year + 1, 8, 15)
    return candidate.isoformat()


def seed_data() -> dict:
    assets = [
        ("assets/macro-kernel.jpg", "İç fındık makro"),
        ("assets/roasted-bowl.jpg", "Kavrulmuş fındık"),
        ("assets/products-flatlay.jpg", "Ürün seçkisi"),
        ("assets/harvest-hands.jpg", "Hasat"),
        ("assets/orchard.jpg", "Fındık bahçesi"),
        ("assets/macro-shell.jpg", "Kabuk dokusu"),
        ("assets/factory-line.jpg", "Üretim hattı"),
        ("assets/hero-crack.jpg", "Fındık tanesi"),
    ]
    products = [
        {"id": "p-natural", "name": "Natürel İç Fındık", "category": "Natürel", "calibre": "9–11 / 11–13 / 13–15 mm", "description": "Giresun ve Levant menşeli, seçilmiş ve optik ayrılmış iç fındık.", "price": 8.75, "image": "assets/macro-kernel.jpg"},
        {"id": "p-roasted", "name": "Kavrulmuş Fındık", "category": "Kavrulmuş", "calibre": "11–13 / 13–15 mm", "description": "Zarı alınmış, kontrollü kavurma ile çıtır ve aromatik.", "price": 10.20, "image": "assets/roasted-bowl.jpg"},
        {"id": "p-chopped", "name": "Kıyılmış Fındık", "category": "İşlenmiş", "calibre": "2–4 / 4–6 / 6–8 mm", "description": "Pastacılık ve çikolata uygulamaları için eşit kıyım.", "price": 9.60, "image": "assets/products-flatlay.jpg"},
        {"id": "p-flour", "name": "Fındık Unu", "category": "İşlenmiş", "calibre": "< 1 mm", "description": "Glutensiz reçeteler için ince öğütülmüş fındık unu.", "price": 7.90, "image": "assets/macro-kernel.jpg"},
        {"id": "p-butter", "name": "Fındık Ezmesi", "category": "İşlenmiş", "calibre": "İnce öğütüm", "description": "Katkısız, %100 fındık ezmesi; 5, 20 ve 200 kg seçenekleri.", "price": 11.40, "image": "assets/products-flatlay.jpg"},
        {"id": "p-oil", "name": "Soğuk Sıkım Fındık Yağı", "category": "İşlenmiş", "calibre": "Filtrelenmiş", "description": "Aroması korunmuş, soğuk sıkım premium fındık yağı.", "price": 14.80, "image": "assets/roasted-bowl.jpg"},
    ]
    return {
        "users": [{"id": "u-admin", "username": "admin", "password": password_hash("findik2024"), "role": "admin"}],
        "settings": {
            "company": "Karadeniz Fındık",
            "phone": "+90 454 123 45 67",
            "whatsapp": "905451234567",
            "email": "info@karadenizfindik.com",
            "address": "Organize Sanayi Bölgesi 3. Cad. No:18, Giresun",
            "hours": "Pazartesi–Cuma 08:00–18:00",
            "social": {"instagram": "https://instagram.com", "linkedin": "https://linkedin.com"},
            "usdRate": 34.5,
            "announcement": {"text": "2026 hasat sezonu için numune ve teklif taleplerinizi bekliyoruz.", "active": True},
            "maintenance": False,
            "harvestDate": next_harvest(),
        },
        "products": products,
        "news": [
            {"id": "n-1", "title": "2026 hasat sezonuna hazırız", "summary": "Bahçeden fabrikaya izlenebilir tedarik planımızı yeniledik.", "body": "Üretici ortaklarımızla birlikte yeni sezonda kalite ve sürdürülebilirlik hedeflerimizi büyütüyoruz.", "date": "2026-05-20", "published": True, "image": "assets/orchard.jpg"},
            {"id": "n-2", "title": "Yeni optik ayırma hattı devrede", "summary": "Saniyede 1.200 taneyi tarayan hattımız kapasitemizi artırdı.", "body": "Yeni nesil kameralarımız renk ve şekil kusurlarını daha hassas ayırıyor.", "date": "2026-04-14", "published": True, "image": "assets/factory-line.jpg"},
            {"id": "n-3", "title": "Sürdürülebilir ambalaj adımı", "summary": "Geri dönüştürülebilir ambalaj kullanımını artırıyoruz.", "body": "Tedarik zincirimizde atığı azaltan yeni paketleme seçeneklerini müşterilerimize sunuyoruz.", "date": "2026-03-08", "published": True, "image": "assets/products-flatlay.jpg"},
        ],
        "faq": [
            {"id": "f-1", "question": "Minimum sipariş miktarı nedir?", "answer": "Standart ihracat siparişlerinde minimum miktar 1 tondur.", "order": 1},
            {"id": "f-2", "question": "Hangi ambalaj seçenekleri mevcut?", "answer": "25 kg vakum, 10 kg azot dolgulu ve 1.000 kg big-bag seçeneklerimiz vardır.", "order": 2},
            {"id": "f-3", "question": "Numune gönderiyor musunuz?", "answer": "Evet, teklif formu üzerinden ürün ve teslimat bilgilerinizi iletmeniz yeterlidir.", "order": 3},
            {"id": "f-4", "question": "Teslimat süresi ne kadar?", "answer": "Stoklu ürünlerde 7–14 iş günü içinde sevkiyat planlanır.", "order": 4},
            {"id": "f-5", "question": "Analiz belgelerini paylaşabilir misiniz?", "answer": "Her parti için analiz ve izlenebilirlik belgeleri satış ekibimiz tarafından paylaşılır.", "order": 5},
            {"id": "f-6", "question": "Hangi ülkelere ihracat yapıyorsunuz?", "answer": "Avrupa, Orta Doğu, Kuzey Amerika ve Asya'ya düzenli ihracat yapıyoruz.", "order": 6},
        ],
        "testimonials": [
            {"id": "t-1", "name": "Marco Rossi", "company": "Dolce Italia", "text": "Her sevkiyatta aynı kalibre ve aromayı alıyoruz. Güvenilir bir iş ortağı.", "rating": 5},
            {"id": "t-2", "name": "Ayşe Demir", "company": "Anadolu Gıda", "text": "Numune sürecinden teslimata kadar hızlı ve şeffaf iletişim.", "rating": 5},
            {"id": "t-3", "name": "Thomas Weber", "company": "Nusswerk GmbH", "text": "Kavrulmuş ürünlerdeki aroma standardı beklentimizin üzerinde.", "rating": 5},
            {"id": "t-4", "name": "Sophie Laurent", "company": "Maison Cacao", "text": "İşlenmiş ürünler, çikolata reçetelerimize mükemmel uyum sağlıyor.", "rating": 5},
        ],
        "gallery": [{"id": f"g-{i}", "title": title, "url": url, "category": "Fabrika" if "fabrika" in title.lower() or "üretim" in title.lower() else "Ürün"} for i, (url, title) in enumerate(assets, 1)],
        "prices": [
            {"id": "pr-1", "name": "Giresun Kalite", "value": 365, "unit": "TL/kg"},
            {"id": "pr-2", "name": "Levant Kalite", "value": 340, "unit": "TL/kg"},
            {"id": "pr-3", "name": "Kavrulmuş", "value": 425, "unit": "TL/kg"},
            {"id": "pr-4", "name": "Fındık Unu", "value": 310, "unit": "TL/kg"},
            {"id": "pr-5", "name": "Fındık Ezmesi", "value": 480, "unit": "TL/kg"},
        ],
        "orders": [
            {"id": "o-1", "code": "KF-2024-0001", "customer": "Dolce Italia", "product": "Natürel İç Fındık", "quantity": 12, "status": "Hazırlanıyor", "steps": [{"name": "Sipariş alındı", "done": True}, {"name": "Üretim ve kalite kontrol", "done": True}, {"name": "Sevkiyata hazırlanıyor", "done": False}, {"name": "Teslim edildi", "done": False}], "date": "2024-10-03"},
            {"id": "o-2", "code": "KF-2024-0002", "customer": "Anadolu Gıda", "product": "Kavrulmuş Fındık", "quantity": 8, "status": "Yolda", "steps": [{"name": "Sipariş alındı", "done": True}, {"name": "Üretim ve kalite kontrol", "done": True}, {"name": "Sevkiyata hazırlanıyor", "done": True}, {"name": "Teslim edildi", "done": False}], "date": "2024-09-18"},
            {"id": "o-3", "code": "KF-2024-0003", "customer": "Nusswerk GmbH", "product": "Fındık Ezmesi", "quantity": 5, "status": "Teslim edildi", "steps": [{"name": "Sipariş alındı", "done": True}, {"name": "Üretim ve kalite kontrol", "done": True}, {"name": "Sevkiyata hazırlanıyor", "done": True}, {"name": "Teslim edildi", "done": True}], "date": "2024-08-10"},
        ],
        "messages": [],
        "quotes": [],
        "subscribers": [],
        "visits": {"total": 0, "pages": {}, "days": {}},
        "activity": [],
    }


def load_db() -> dict:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    if not DB_PATH.exists():
        data = seed_data()
        save_db(data)
        return data
    try:
        data = json.loads(DB_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        data = seed_data()
        save_db(data)
    for key, value in seed_data().items():
        data.setdefault(key, value)
    data.setdefault("settings", {}).setdefault("usdRate", 34.5)
    return data


def save_db(data: dict) -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    tmp = DB_PATH.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(DB_PATH)


DB = load_db()


def public_data() -> dict:
    return {key: DB.get(key) for key in ("settings", "products", "news", "faq", "testimonials", "prices", "gallery", "orders")}


class Handler(SimpleHTTPRequestHandler):
    server_version = "KaradenizFindik/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        return

    def send_json(self, payload, status=200, download=False):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        if download:
            self.send_header("Content-Disposition", 'attachment; filename="db.json"')
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def body(self):
        size = int(self.headers.get("Content-Length", "0") or 0)
        if size > 5 * 1024 * 1024:
            return {}
        try:
            return json.loads(self.rfile.read(size) or b"{}")
        except json.JSONDecodeError:
            return {}

    def auth(self):
        header = self.headers.get("Authorization", "")
        token = header[7:].strip() if header.startswith("Bearer ") else ""
        return SESSIONS.get(token)

    def require_admin(self):
        if not self.auth():
            self.send_json({"error": "Yetkisiz erişim"}, 401)
            return False
        return True

    def record(self, action, detail=""):
        DB["activity"].insert(0, {"id": uid("log-"), "action": action, "detail": detail, "date": now()})
        del DB["activity"][100:]

    def write(self):
        save_db(DB)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path.rstrip("/")) or "/"
        query = parse_qs(parsed.query)
        if path == "/api/public":
            with LOCK:
                data = public_data()
                data["harvestDate"] = DB["settings"].get("harvestDate")
                data["maintenance"] = DB["settings"].get("maintenance", False)
                data["announcement"] = DB["settings"].get("announcement", {})
            return self.send_json(data)
        if path == "/api/track":
            code = (query.get("code") or [""])[0].strip().upper()
            found = next((o for o in DB["orders"] if o.get("code", "").upper() == code), None)
            return self.send_json(found or {"error": "Sipariş kodu bulunamadı"}, 200 if found else 404)
        if path.startswith("/api/admin/"):
            if not self.require_admin():
                return
            resource = path[len("/api/admin/"):]
            if resource == "dashboard":
                with LOCK:
                    visits = DB["visits"]
                    recent = (datetime.now().date() - timedelta(days=6))
                    last7 = [{"date": (recent + timedelta(days=i)).isoformat(), "count": visits.get("days", {}).get((recent + timedelta(days=i)).isoformat(), 0)} for i in range(7)]
                    payload = {"messages": len([x for x in DB["messages"] if not x.get("read")]), "quotes": len([x for x in DB["quotes"] if x.get("status", "Yeni") != "Kapandı"]), "orders": len(DB["orders"]), "subscribers": len(DB["subscribers"]), "visits": visits.get("total", 0), "today": visits.get("days", {}).get(date.today().isoformat(), 0), "pages": visits.get("pages", {}), "last7": last7, "messagesList": DB["messages"][:5]}
                return self.send_json(payload)
            if resource == "settings":
                return self.send_json(DB["settings"])
            if resource == "messages":
                return self.send_json(DB["messages"])
            if resource == "quotes":
                return self.send_json(DB["quotes"])
            if resource == "subscribers":
                return self.send_json(DB["subscribers"])
            if resource == "log":
                return self.send_json(DB["activity"])
            if resource == "export":
                return self.send_json(DB, download=True)
            if resource in ("products", "news", "faq", "testimonials", "gallery", "orders", "prices"):
                return self.send_json(DB[resource])
            return self.send_json({"error": "Uç bulunamadı"}, 404)
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path.rstrip("/")) or "/"
        data = self.body()
        if path == "/api/login":
            username, password = data.get("username", ""), data.get("password", "")
            user = next((u for u in DB["users"] if u["username"] == username and u["password"] == password_hash(password)), None)
            if not user:
                return self.send_json({"error": "Kullanıcı adı veya şifre hatalı"}, 401)
            token = secrets.token_hex(24)
            SESSIONS[token] = user["id"]
            return self.send_json({"token": token, "user": {"username": user["username"], "role": user["role"]}})
        if path == "/api/contact":
            if not data.get("email") or not data.get("ad"):
                return self.send_json({"error": "Ad ve e-posta zorunludur"}, 400)
            with LOCK:
                item = {"id": uid("m-"), "date": now(), "read": False, **data}
                DB["messages"].insert(0, item)
                self.write()
            return self.send_json({"ok": True, "message": "Mesajınız alındı."}, 201)
        if path == "/api/quote":
            with LOCK:
                item = {"id": uid("q-"), "date": now(), "status": "Yeni", **data}
                DB["quotes"].insert(0, item)
                self.write()
            return self.send_json({"ok": True, "id": item["id"]}, 201)
        if path == "/api/newsletter":
            email = str(data.get("email", "")).strip()
            if "@" not in email or "." not in email:
                return self.send_json({"error": "Geçerli bir e-posta yazın"}, 400)
            with LOCK:
                if not any(x["email"].lower() == email.lower() for x in DB["subscribers"]):
                    DB["subscribers"].insert(0, {"id": uid("s-"), "email": email, "date": now()})
                    self.write()
            return self.send_json({"ok": True, "message": "Bülten kaydınız alındı."}, 201)
        if path == "/api/visit":
            page = str(data.get("page", "bilinmeyen"))
            with LOCK:
                visits = DB["visits"]
                visits["total"] = visits.get("total", 0) + 1
                visits.setdefault("pages", {})[page] = visits.setdefault("pages", {}).get(page, 0) + 1
                visits.setdefault("days", {})[date.today().isoformat()] = visits.setdefault("days", {}).get(date.today().isoformat(), 0) + 1
                self.write()
            return self.send_json({"ok": True})
        if path.startswith("/api/admin/") and self.require_admin():
            resource = path[len("/api/admin/"):]
            if resource == "settings":
                with LOCK:
                    DB["settings"].update(data)
                    self.record("Ayarlar güncellendi")
                    self.write()
                return self.send_json(DB["settings"])
            if resource == "password":
                user_id = self.auth()
                old, new = data.get("oldPassword", ""), data.get("newPassword", "")
                user = next((x for x in DB["users"] if x["id"] == user_id), None)
                if not user or user["password"] != password_hash(old) or len(new) < 6:
                    return self.send_json({"error": "Mevcut şifre hatalı veya yeni şifre çok kısa"}, 400)
                with LOCK:
                    user["password"] = password_hash(new)
                    self.record("Yönetici şifresi değiştirildi")
                    self.write()
                return self.send_json({"ok": True})
            if resource == "upload":
                image = str(data.get("data", ""))
                if not image.startswith("data:image/") or len(image) > 4_200_000:
                    return self.send_json({"error": "Görsel 3 MB'dan küçük olmalı"}, 400)
                try:
                    header, encoded = image.split(",", 1)
                    ext = header.split(";")[0].split("/")[-1].replace("jpeg", "jpg")
                    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
                    filename = f"{uuid.uuid4().hex}.{ext}"
                    (UPLOAD_DIR / filename).write_bytes(base64.b64decode(encoded))
                except (ValueError, OSError):
                    return self.send_json({"error": "Görsel yüklenemedi"}, 400)
                with LOCK:
                    self.record("Galeri görseli yüklendi", filename)
                    self.write()
                return self.send_json({"url": f"assets/uploads/{filename}"}, 201)
            if resource in ("products", "news", "faq", "testimonials", "gallery", "orders", "prices"):
                with LOCK:
                    item = {"id": uid(resource[:2] + "-"), **data}
                    DB[resource].insert(0, item)
                    self.record(f"{resource} oluşturuldu", item["id"])
                    self.write()
                return self.send_json(item, 201)
        return self.send_json({"error": "Uç bulunamadı"}, 404)

    def do_PUT(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path.rstrip("/"))
        data = self.body()
        if not path.startswith("/api/admin/") or not self.require_admin():
            return
        resource_path = path[len("/api/admin/"):]
        if resource_path == "settings":
            with LOCK:
                DB["settings"].update(data)
                self.record("Ayarlar güncellendi")
                self.write()
            return self.send_json(DB["settings"])
        bits = resource_path.split("/")
        resource, item_id = bits[0], bits[1] if len(bits) > 1 else ""
        if resource == "messages" and item_id:
            item = next((x for x in DB["messages"] if x["id"] == item_id), None)
            if not item:
                return self.send_json({"error": "Kayıt bulunamadı"}, 404)
            item["read"] = True
            self.record("Mesaj okundu", item_id)
            self.write()
            return self.send_json(item)
        if resource == "quotes" and item_id:
            item = next((x for x in DB["quotes"] if x["id"] == item_id), None)
            if not item:
                return self.send_json({"error": "Kayıt bulunamadı"}, 404)
            item.update(data)
            self.record("Teklif durumu güncellendi", item_id)
            self.write()
            return self.send_json(item)
        if resource in ("products", "news", "faq", "testimonials", "gallery", "orders", "prices") and item_id:
            item = next((x for x in DB[resource] if x["id"] == item_id), None)
            if not item:
                return self.send_json({"error": "Kayıt bulunamadı"}, 404)
            item.update(data)
            self.record(f"{resource} güncellendi", item_id)
            self.write()
            return self.send_json(item)
        return self.send_json({"error": "Uç bulunamadı"}, 404)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path.rstrip("/"))
        if not path.startswith("/api/admin/") or not self.require_admin():
            return
        bits = path[len("/api/admin/"):].split("/")
        if len(bits) != 2:
            return self.send_json({"error": "Uç bulunamadı"}, 404)
        resource, item_id = bits
        if resource not in ("products", "news", "faq", "testimonials", "gallery", "orders", "prices", "messages", "subscribers"):
            return self.send_json({"error": "Uç bulunamadı"}, 404)
        with LOCK:
            before = len(DB[resource])
            DB[resource][:] = [x for x in DB[resource] if x.get("id") != item_id]
            if before == len(DB[resource]):
                return self.send_json({"error": "Kayıt bulunamadı"}, 404)
            self.record(f"{resource} silindi", item_id)
            self.write()
        return self.send_json({"ok": True})


if __name__ == "__main__":
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Karadeniz Fındık sunucusu http://localhost:{PORT}")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
