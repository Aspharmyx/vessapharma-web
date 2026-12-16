# vessapharma.com — Vessa Pharma Kurumsal Web Sitesi

Ankara İvedik OSB'de faaliyet gösteren, eczacı kuruculu, **ISO 22716 (GMP)**, **ISO 9001**, **ISO 10002** ve **OIC/SMIIC 4:2018 Helal** sertifikalı kozmetik fason üretim (CDMO) tesisi **Vessa Pharma** için sıfırdan tasarlanmış, çok sayfalı, saf statik kurumsal web sitesi.

- **Sıfır bağımlılık, sıfır build adımı:** Doğrudan nginx / VPS üzerinde diskten sunulur.
- **Self-hosted tipografi:** `Space Grotesk`, `Inter` ve `JetBrains Mono` (Latin + Latin-Ext Türkçe tam destekli WOFF2) yerelden yüklenir; dış CDN yoktur.
- **SEO & AI-SEO (GEO/AEO):** Çok sayfalı temiz URL mimarisi, `Organization` + `Service` + `FAQPage` + `Article` + `BreadcrumbList` JSON-LD şemaları, `/sitemap.xml`, `/robots.txt`, `/llms.txt` ve `/llms-full.txt`.

## Sayfa Mimarisi

```text
/                                              # Ana sayfa (konumlandırma, hizmetler, kategori sekmeleri, Orvessa kanıtı, süreç, tesis, teklif planlayıcı, SSS)
/hizmetler/                                    # Private Label (Ar-Ge), White Label, Formül Transferi, ÜTS/ÜGD, MOQ ölçek tablosu
/urun-gruplari/                                # 6 ana kategori, aktif yetkinlikleri, ambalaj matrisi, canlı Orvessa parti örneği
/kalite-ve-tesis/                              # 40 L / 200 L / 500 L 304L kazanlar, 4 onaylı sertifika (belge no'lu), gerçek tesis galerisi
/hakkimizda/                                   # Kurucu Ecz. Alaattin Baki Doğan, bilimsel ilkeler, global hammadde ağı, Orvessa
/iletisim/                                     # İnteraktif teklif planlayıcı (WhatsApp + e-posta + pano kopyalama) ve Ankara konum
/rehber/                                       # SEO & AI-SEO bilgi merkezi
  /rehber/kendi-kozmetik-markani-kurmak/
  /rehber/dusuk-adetli-kozmetik-fason-uretim/
  /rehber/kozmetik-uts-kaydi-ve-guvenlik-degerlendirmesi/
/llms.txt & /llms-full.txt                     # Yapay zekâ arama motorları için doğrulanmış kurumsal referans
/sitemap.xml & /robots.txt & /404.html
```

## Yayınlama (VPS / Nginx)

Tüm dosyalar statiktir. Repodaki kök dosyaları `/srv/www/vessapharma` altına kopyalamanız (veya `git pull` yapmanız) yeterlidir. Nginx tarafında `try_files $uri $uri/ =404;` tanımlı olduğu sürece tüm alt sayfalar (`/hizmetler/`, `/rehber/...` vb.) `.html` uzantısı olmadan temiz URL ile açılır.

## Doğrulanmış Kurumsal Gerçekler

- **Kurucu:** Ecz. Alaattin Baki Doğan (Eczacı, Farmasötik Teknoloji doktora çalışmaları)
- **Ekipman:** 200 L ve 500 L ceketli, homojenizatörlü, çapa ve sıyırıcı karıştırıcılı 304L paslanmaz çelik kazanlar + 40 L pilot kazanlar + pnömatik yarı otomatik dolum
- **MOQ:** Standart 500 adet; seçili serum/yağ bazlı ve pilot projelerde hammadde/ambalaj uygunluğuna göre 250 adetten esnek değerlendirme
- **Sertifikalar:** ISO 22716:2013 (`CGM-26.06.355`), ISO 9001:2015 (`QMS-26.06.355`), ISO 10002:2018 (`M-26.06.355`), OIC/SMIIC 4:2018 Helal (`HLL-389-1114`)
- **İletişim:** `+90 532 408 21 11` · `info@vessapharma.com` · İvedik OSB Mah. 1354 Cad. No:113/3, Yenimahalle / Ankara
