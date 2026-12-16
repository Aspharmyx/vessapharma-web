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
     - Destination address: `info@vessapharma.com` *(veya Email Routing'de onaylı hedef mailiniz)*
   - *(Opsiyonel)* **Variables and Secrets** altına `FROM_EMAIL` = `noreply@vessapharma.com` ve `TO_EMAIL` = `info@vessapharma.com` ekleyin (eklemezseniz varsayılan olarak bunlar kullanılır).
4. **Route (URL) bağlayın:**
   - Cloudflare → `vessapharma.com` → **Workers Routes** → **Add route**:
     - Route: `www.vessapharma.com/api/quote`
     - Worker: `vessa-quote-worker`
   - *(İsteğe bağlı olarak `vessapharma.com/api/quote` için de ekleyebilirsiniz.)*

## Test Etme
Sitenizde teklif formuna bir test numarası/e-postası yazıp **"Teklifi Doğrudan Gönder"** butonuna tıklayın:
- Ekranda yeşil *"Teşekkürler! Proje özetiniz doğrudan info@vessapharma.com adresine iletildi."* mesajını göreceksiniz ve birkaç saniye içinde e-posta kutunuza düşecektir.
