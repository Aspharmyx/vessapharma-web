# DESIGN-BRIEF — vessapharma.com yeniden tasarım

Bu brief, sayfayı **yeniden tasarlayacak** bir tasarımcıya veya yapay zekâya verilir.
Kodun tamamı bu repoda; içerik ve kısıtlar aşağıda.

## Kimin için

**Vessa Pharma** — Ankara İvedik OSB'de kozmetik fason üretim (CDMO / private label) yapan, eczacı kuruculu bir tesis.
İki iş hattı: (1) marka sahipleri için fason üretim, (2) kendi dermokozmetik markası Orvessa.
Hedef kitle: kozmetik markası kuran/kurmuş KOBİ'ler, e-ticaret satıcıları, ihracatçılar, eczacı girişimciler.

## Sayfanın işi (tek cümle)

**"Bu tesis benim formülümü güvenle, belgeli ve doğru maliyetle üretebilir mi?"** sorusuna ilk 10 saniyede "evet" dedirtmek ve brief/teklif isteği aldırmak.

## Kanıtlanmış, yazılabilir gerçekler

| Bilgi | Değer |
|---|---|
| Sertifikalar | ISO 22716 (GMP), ISO 9001, ISO 10002, Helal |
| Ekipman | 200 L + 500 L tank, 40 L çelik kazan, pnömatik yarı otomatik dolum |
| Başlangıç partisi | 500 adet (krem/emülsiyon); serum/yağ bazlıda daha düşük konuşulabilir |
| Kurucu | Eczacı, farmasötik teknoloji doktorası |
| Adres | İvedik OSB Mah. 1354 Cad. No:113/3, Yenimahalle / Ankara |
| Telefon | +90 532 408 21 11 |
| LinkedIn | linkedin.com/company/vessa-pharma |
| Ürün tipleri | serum, krem/losyon, temizleyici, jel, tonik, saç bakımı, vücut & intim bakım |

## Kullanılmaması gerekenler (yanlış beyan riski)

- **AB Sorumlu Kişi / CPNP / PIF / "Fransa'dan Avrupa'ya giriş"** — sözleşme yok, kullanılmıyor.
- Uydurma kapasite (adet/gün), uydurma müşteri adı/logo, uydurma ödül.
- AI ile üretilmiş "tesis fotoğrafı"nı gerçekmiş gibi kullanmak.

## Gerçek fotoğraflar (`assets/img/source/`)

1. `...12.16.13 (1).jpeg` — **tanklar + operatör + parti kâğıdı** (dikey 1200×1600) → en güçlü aday
2. `...12.16.13 (2).jpeg` — laboratuvar tezgâhı, beher, pH metre (dikey)
3. `...12.16.13 (3).jpeg` — dolum hattı, beyaz şişe sıraları (yatay 1600×1067)
4. `...12.16.13.jpeg` — iki serum formülü yan yana, tezgâhta (yatay 1600×1200)
5. `...12.24.48.jpeg` — 500–600 beyaz pompalı şişe (dikey)
6. `...12.24.00.jpeg` — tedarikçi fuarı (dikey; zayıf, destek görsel)

İşlenmiş halleri: `assets/img/hero-*.webp|jpg` (1920×1080), `gallery-*.webp|jpg`.

## Teslim beklenenler

1. Yeni `index.html` + `assets/css/*` (tek dosya olabilir) — **statik**, build yok.
2. Aynı `<section id>`'ler korunur: `#hizmetler`, `#uretim`, `#surec`, `#tesis`, `#sss`, `#iletisim`.
3. Mevcut SEO blokları (JSON-LD Organization+Service, OG, hreflang, canonical) korunur.
4. Mobil 360px → masaüstü 1440px arası kırılım; yatay taşma yok.
5. JS kapalıyken içerik görünür (menü için `<noscript>` fallback).
6. Lighthouse: Performans ≥ 95, Erişilebilirlik ≥ 95 (hedef).
7. Değişiklik gerekçeleri kısa bir `docs/REDESIGN-NOTES.md` içinde.

## Kaçınılacaklar

- 999px hap butonların her yerde tekrarı, aşırı letter-spacing'li eyebrow, dört farklı yerde altın vurgu.
- Koyu yeşil overlay'in fotoğrafı çamurlu göstermesi.
- Tek satıra sıkışmış düşük kontrastlı güven maddeleri.
- Hero'da tek başına cep telefonu (kurumsal hat yoksa telefon ikincil kalabilir, ana CTA form/WhatsApp olsun).

## Önerilen yön (zorunlu değil)

**"Temiz oda" estetiği:** açık, neredeyse beyaz zemin; koyu yeşil sadece başlık/buton; altın tek vurgu (küçük). Hero'da gerçek tank/operatör fotoğrafı sağ yarıda, solda net başlık; altında 4 kanıt kartı (ISO, tank, 500 adet, eczacı). Tipografi: güçlü bir grotesk ya da bilinçli serif/sans eşleşmesi. Sertifika şeridi (ISO 22716 · ISO 9001 · ISO 10002 · Helal) ayrı, okunur bir bant.
