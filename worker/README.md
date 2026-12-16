# Cloudflare Worker — Doğrudan Teklif Formu Kurulumu (5 Dakika, Ücretsiz)

Sitedeki teklif formu (`POST /api/quote`) bu Worker aktif edildiğinde kullanıcının cihazında e-posta uygulaması aramadan talepleri **doğrudan `info@vessapharma.com` adresinize** gönderir. Worker kurulana kadar da form otomatik olarak `mailto:` yedeğine düşer — hiçbir kesinti olmaz.

## Adım Adım Kurulum (Cloudflare Dashboard)

1. **Cloudflare Email Routing doğrulaması:**
   - Cloudflare → `vessapharma.com` → **Email** → **Email Routing** → `info@vessapharma.com` adresinin yönlendirildiği hedef e-postanın *Verified* (Onaylı) olduğundan emin olun.
2. **Worker oluşturun:**
   - Cloudflare sol menü → **Workers & Pages** → **Create** → **Create Worker** → Adına `vessa-quote-worker` verip **Deploy** deyin.
   - **Edit code** butonuna tıklayın ve bu klasördeki `quote-worker.js` dosyasının içeriğini yapıştırıp **Deploy** deyin.
3. **Email Routing bağlantısı (`SEND_EMAIL`) ekleyin:**
   - Worker sayfasında **Settings** → **Bindings** → **Add** → **Send Email**:
     - Variable name: `SEND_EMAIL`
     - Destination address: **Email Routing'de doğrulanmış hedef adresiniz** (ör. `a.baki_2002@hotmail.com`).
       ⚠️ Buraya `info@vessapharma.com` yazılamaz — Cloudflare `send_email` binding'i yalnızca **verified destination** adreslere gönderir; alias'a mail atılırsa `email to info@vessapharma.com not allowed` hatası verir (`502`).
   - **Variables and Secrets** altına şunları ekleyin:
     - `FROM_EMAIL` = `noreply@vessapharma.com`
     - `TO_EMAIL` = `info@vessapharma.com` (e-postanın görünen *To:* başlığı)
     - `DEST_EMAIL` = `a.baki_2002@hotmail.com` (zarf alıcısı; `SEND_EMAIL` binding'indeki doğrulanmış adresle aynı)
4. **Route (URL) bağlayın:**
   - Cloudflare → `vessapharma.com` → **Workers Routes** → **Add route**:
     - Route: `www.vessapharma.com/api/quote`
     - Worker: `vessa-quote-worker`
   - *(İsteğe bağlı olarak `vessapharma.com/api/quote` için de ekleyebilirsiniz.)*

## Test Etme
Sitenizde teklif formuna bir test numarası/e-postası yazıp **"Teklifi Doğrudan Gönder"** butonuna tıklayın:
- Ekranda yeşil *"Teşekkürler! Proje özetiniz doğrudan info@vessapharma.com adresine iletildi."* mesajını göreceksiniz ve birkaç saniye içinde e-posta kutunuza düşecektir.
