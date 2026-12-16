# v2 — "batch record" yönü

`design/v2` dalındaki bu klasör, vessapharma.com için ikinci tasarım yönüdür.
**Canlı değil.** Yerel önizleme: `/srv/www/vessapharma-v2` (nginx 8090) — yayına almak için
kök klasöre (index.html, assets/, 404.html, favicon.svg, robots.txt, sitemap.xml) kopyalanır.

## Fikir

Sayfa bir **üretim kaydı / tesis künyesi** gibi davranır: teknik, ölçülü, beyaz zemin üzerine mürekkep lacivert.
Fotoğraflar "galeri" değil, **plaka** (numaralı, çerçeveli, altında parti notu) olarak sunulur.
Hero'daki kart gerçek bir "batch record" estetiğinde: satır satır tesis bilgisi.

## Neler değişti (v1'e göre)

- **Renk:** v1'in zümrüt + altın paleti atıldı. Yerine mürekkep lacivert `#0c1830`, kobalt `#2448d4`,
  buz mavisi `#eef3fb`, kağıt beyazı. Logo mavisi/teali sayfaya oturuyor.
- **Tipografi:** Space Grotesk (başlık) + Inter (metin) + JetBrains Mono (etiket/veri).
  Fontlar **self-host** (Google'dan indirildi, woff2); dış CDN yok. Toplam 224 KB.
- **Hero:** graph-paper ızgara zemin; solda başlık + CTA, sağda "Tesis künyesi" kartı (satır satır veri).
  Kartta: tesis, kurucu, kalite, kapasite, izlenebilirlik.
- **Bölüm yapısı:** 01 Nasıl çalışırız (3 hizmet satırı) → 02 Ne üretiyoruz tablosu + sertifika şeridi →
  03 Süreç (S-01…S-06 ızgara) → 04 Tesis plakaları 01–05 → 05 SSS (details/summary) → 06 İletişim (koyu lacivert).
- **Tablolar:** Format–parti–tank eşleşmesi gerçek bir `<table>` (SEO + erişilebilirlik).
- **Plakalar:** 5 gerçek fotoğraf; tek sıra galeri yerine asimetrik 2+3 ızgara, numaralı çerçeve + mono caption.

## İçerik kuralları (v1 ile aynı)

- ISO 22716 (GMP), ISO 9001, ISO 10002, Helal — gerçek.
- 500 adet (krem/emülsiyon), serum/yağ bazlıda daha düşük.
- **AB Sorumlu Kişi / CPNP / PIF yazılmıyor** (sözleşme yok).
- Form hâlâ `mailto:info@vessapharma.com` (adres onaylanınca değişecek).

## Teknik

- Statik; framework/build yok. JS sadece mobil menü + kaydırma reveal (IntersectionObserver, ilk ekrandakiler asla gizlenmez).
- Erişilebilirlik: `:focus-visible`, `details/summary` SSS, tablo başlıkları, alt metinler, `prefers-reduced-motion`.
- Kırılımlar: 1440 / 980 / 720 / 420 (butonlar 420 altında alt alta).
- `scroll-margin-top` ile anchor başlıkları sticky header'ın altında kalmıyor.
