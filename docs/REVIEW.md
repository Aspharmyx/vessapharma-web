# REVIEW — mevcut sayfanın eleştirisi ve açık sorular

Bu dosya, sayfayı tarafsız gözle inceleyip yeniden tasarlayacak bir AI veya tasarımcı için yazıldı.
Amaç: **ne çalışıyor, ne çalışmıyor, hangi kısıtlar korunacak.**

Canlı sayfa: https://www.vessapharma.com/ · Ekran görüntüsü: `docs/current-desktop.png`

---

## 1. İyi olanlar (korunacak)

- **Net konumlandırma:** "Kozmetik CDMO · Ankara", "fason üretim" kelimesi ilk ekranda geçiyor.
- **Başlık fikri:** "Formülü eczacı kurar, tesis üretir." — kurucunun eczacı + farmasötik teknoloji doktorası kimliğini tek cümlede anlatıyor. Rakiplerin çoğunda böyle bir ayrıştırıcı yok.
- **Somut rakamlar:** ISO 22716 (GMP), 200 L + 500 L tank, 500 adetlik başlangıç partisi.
- **Dönüşüm yolu:** "Brief gönder" + telefon + SSS + form.
- **Teknik temel:** statik HTML, JSON-LD, canonical, hreflang, sitemap, robots, WebP + JPEG fallback.

## 2. Zayıf olanlar (yeniden tasarımda çözülecek)

### Görsel / hero
- Hero fotoğrafı **küçük tezgâh karıştırıcı + elde beher** gösteriyor; oysa metin "200 L ve 500 L tanklarla üretiyoruz" diyor. Görsel, iddianın altında kalıyor → güven kaybı.
- Koyu yeşil overlay fotoğrafı **çamurlu ve kasvetli** gösteriyor; temiz oda "parlak, steril, kontrollü" satar.
- Sağdaki teknisyenin başı kadrajda kesiliyor; sağ yarı sadece beyaz tulum kütlesi. Kompozisyon dengesiz.
- Hero'da metin bloğu üstte ve altta büyük boşluklar var; CTA'lar birbirine yakın, güven maddeleri sıkışık.

### Tipografi
- Serif başlık + sans gövde + italik altın fiil = "ajans şablonu" klişesi. Ya net bir serif/sans eşleşmesi ya da tamamen modern bir sans ile bilinçli bir sistem kurulmalı.
- Marka altı "KOZMETİK CDMO · ANKARA" çok küçük ve açık gri → okunmuyor.
- Eyebrow'daki aşırı harf aralığı legibiliteyi düşürüyor.
- Altın rengi dört ayrı yerde (eyebrow, başlık kelimesi, CTA, madde işaretleri) → vurgu hiyerarşisi kayboluyor.
- Güven maddeleri tek satırda, küçük ve düşük kontrastlı → B2B'de tam da bakılacak yer.

### Düzen
- Tüm butonlar 999px hap; formel serif başlıkla çelişiyor, "şablon" hissi veriyor.
- Sağ yarı görsel olarak boş; istatistik kartı / sertifika rozeti / tank görseli yok.
- İlk ekranın altında bir sonraki bölümün 40px'lik beyaz dilimi görünüyor; geçiş yok.
- Header logosu 1440px tuvalde küçük.

### Renk
- Koyu zeytin/petrol yeşili + hardal altın = kahve markası / hukuk bürosu çağrışımı; temiz oda / farma çağrışımı değil.
- Logo mavisi/teal'i ile hero yeşili birbirine bağlanmıyor.

### B2B güvenilirlik
- Sertifika sadece küçük gri bir maddede; rozet/dosya indirme/tesis fotoğrafı yok.
- Hero CTA'da sadece cep telefonu (+90 532) var — kurumsal Ankara sabit hattı yok.
- "Brief gönder" ajans dili; "Teklif alın / RFQ gönderin / Numune talebi" daha endüstriyel.
- Şablon estetiği "yeni kurulmuş küçük atölye" izlenimi veriyor; oysa hedef kitle marka sahipleri ve hammadde tedarikçileri.

## 3. Açık sorular (tasarım kararı bunlara bağlı)

1. **Hero fotoğrafı:** Elimizde 6 gerçek kare var (`assets/img/source/`): tanklar + operatör, dolum hattı, serum dizilimi, lab tezgâhı, 500–600 şişe, tedarikçi fuarı. Hangisi hero olmalı — ya da yeni bir çekim mi gerekir? (Tank+operatör en güçlü aday; dolum hattı en "ölçek" hissi veren.)
2. **Palet:** Mevcut zümrüt + altın mı kalacak, yoksa temiz beyaz/açık gri zemin + koyu yeşil + tek altın vurgu mu? (İkincisi CDMO'ya daha yakın duruyor.)
3. **Tipografi:** Serif başlık kimliği korunsun mu (eczacı/klasik), yoksa modern sans'a mı geçilsin? (Sistem fontu kullanılıyor; self-host woff2 eklenebilir.)
4. **Dil:** `/en/` İngilizce sayfa da aynı tasarımla mı çıkacak?
5. **Form:** Şu an `mailto:` — gerçek bir uç nokta (Formspree/Brevo/Cloudflare Worker) mi, WhatsApp linki mi?
6. **Sertifika görselleri:** ISO 22716 / Helal belge görselleri eklenebilir mi (PDF var, görsel yok)?
7. **Orvessa:** Kendi marka (Orvessa) ayrı bir bölüm mü, sadece footer linki mi kalmalı?

## 4. Na yapılmaz (sınırlar)

- RP / CPNP / PIF / "AB Sorumlu Kişi" iddiası **kullanılmaz** (sözleşme yok). İhracat desteği olarak sadece "İngilizce teknik dosya, etiket/INCI, ihracat evrakı" denir.
- Uydurma sertifika, uydurma müşteri logosu, uydurma kapasite rakamı (adet/gün) yazılmaz.
- Yeni fotoğraf üretilirse **AI ile üretilmiş görsel gerçek tesismiş gibi sunulmaz** (etik ve ticari risk). Ya gerçek çekim ya da açıkça illüstrasyon/şema.
