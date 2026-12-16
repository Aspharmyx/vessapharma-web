# vessapharma.com — Vessa Pharma kurumsal site

Vessa Pharma (Ankara) için **statik** tek sayfalık kurumsal site: kozmetik fason üretim / CDMO.
WordPress yok, build adımı yok, çalışma zamanı bağımlılığı yok — dosyalar doğrudan sunulur.

**Canlı:** https://www.vessapharma.com/

## Yapı

```
index.html              # ana sayfa (TR)
404.html                # 404
robots.txt / sitemap.xml
favicon.svg
assets/
  css/site.css          # tüm stiller, en üstte design token'lar
  js/site.js            # menü aç/kapa + aktif bölüm vurgusu (bağımlılıksız)
  img/
    hero-*.webp|jpg     # 1920x1080 hero görselleri
    gallery-*.webp|jpg  # galeri kareleri
    logo-vessa*.png     # logo (renkli + beyaz)
    source/             # ham fotoğraflar (yeniden export için)
docs/
  DESIGN-BRIEF.md       # tasarım/redesign yapacak kişi veya AI için brief
  REVIEW.md             # mevcut sayfanın eleştirisi + açık sorular
```

## Nasıl yayınlanıyor

Sunucu: VPS `38.45.81.40` (nginx, 8080 portu) → Cloudflare Tunnel → Cloudflare proxy.

- nginx config: `/etc/nginx/sites-available/vessapharma.com`
- kök dizin: `/srv/www/vessapharma`
- `vessapharma.com` → 301 → `https://www.vessapharma.com` (kanonik host)
- Static olduğu için sunucuda PHP/DB yok; tüm dosyalar diskten gider.

Güncelleme: dosyaları `/srv/www/vessapharma` altına kopyala (veya bu repoyu oraya klonla), nginx'e dokunmaya gerek yok.

## İçerik kuralları (pazarlama ekibi için)

- **ISO 22716 (GMP), ISO 9001, ISO 10002, Helal** — mevcut ve yazılabilir.
- **500 adet** krem/emülsiyon partisi için alt sınır; serum/yağ bazlılarda daha düşük konuşulabilir.
- **Fransa üzerinden AB Sorumlu Kişi / CPNP / PIF** HENÜZ SÖZLEŞMEYE BAĞLANMADI → sitede bu iddia KULLANILMAZ. Bir gün sözleşme kapanırsa ayrı bir sayfa/eksen olarak eklenir.
- İhracat için söylenebilecekler: İngilizce teknik dosya, etiket/INCI uyumu, ihracat evrakı.
- İletişim: `+90 532 408 21 11`, İvedik OSB Mah. 1354 Cad. No:113/3, Yenimahalle / Ankara.
- E-posta adresi henüz onaylanmadı; form `mailto:info@vessapharma.com` kullanıyor (değişecek).

## Teknik kısıtlar (redesign sırasında korunacak)

1. Statik HTML/CSS/JS. Framework, build aracı, npm bağımlılığı yok.
2. JS kapalıyken de okunabilir olmalı (içerik HTML'de).
3. Türkçe içerik; `lang="tr"`. `/en/` İngilizce sayfa henüz yok (planlı).
4. Tek sayfa, `#` bağlantıları ve `<section id>` yapısı korunmalı (SEO + mevcut anchor'lar).
5. Lighthouse hedefi: Performans ≥ 95, Erişilebilirlik ≥ 95.
6. Dış font CDN yok (sistem font yığını) — istenirse tek woff2 self-host edilebilir.
7. Mevcut SEO: JSON-LD `Organization` + `Service`, OG/Twitter, `hreflang`, `canonical`. Redesign'da korunur.
