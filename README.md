# HobaaLive.net — GitHub Pages

Bu depo yalnızca Hobaa'nın statik tanıtım sitesidir. Mevcut mbluegame.com.tr deposundan ayrıdır. Firebase / Android değişikliği içermez.

## 1. GitHub Pages ve Cloudflare DNS

- ZIP'i aç, içindeki dosyaları (assets/, CNAME, .nojekyll dahil) yeni `hobaalive` deposunun köküne yükle. GitHub Pages için depo görünürlüğü ve planının uygun olduğundan emin ol.
- GitHub hesap ayarlarında alan adını TXT kaydıyla doğrula. Depo Settings > Pages > Deploy from a branch > main > /(root). Custom domain: `hobaalive.net`.
- Cloudflare'a `hobaalive.net` ekle. Güzel Hosting'de yalnızca bu alan adının nameserver kayıtlarını Cloudflare'ın sana verdiği iki değerle değiştir. Varsa mevcut DNS kayıtlarını koru; çakışan eski web kayıtlarını kontrol et. mbluegame.com.tr'yi değiştirme.
- Cloudflare DNS'te aşağıdaki A kayıtlarını ekle; Proxy status: DNS only (gri bulut):

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | GITHUB-KULLANICI-ADIN.github.io |

Son satır yer tutucudur; GitHub hesabının gerçek github.io adresi ile değiştir. www ve kök alan adındaki çakışan eski A/CNAME kayıtlarını kaldırmadan önce doğru hedefi doğrula. GitHub Pages DNS doğrulaması geçince Enforce HTTPS seçeneğini aç.

Kaynak: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## 2. Kurumsal e-posta (öneri: Zoho Mail)

GitHub Pages posta kutusu sağlamaz. Cloudflare DNS ile Zoho Mail birlikte kullanılabilir. Zoho'nun hesabına/region'a uygun planı seç (ücretsiz plan mevcutsa kullanabilirsin). Zoho Admin Console'da `hobaalive.net` ekle; TXT doğrulama kaydını Cloudflare'a yaz. Zoho'nun hesabına özel MX, SPF, DKIM değerlerini gir; başka bir e-posta sağlayıcısının çakışan MX kayıtlarını kullanma. DMARC'ı da SPF/DKIM testinden sonra yapılandır. Cloudflare Email Routing'i aynı alan adında Zoho MX ile eş zamanlı etkinleştirme.

Oluşturulacak adresler (ayrı kullanıcılar veya ihtiyaca göre takma adresler):
- destek@hobaalive.net — kullanıcı desteği
- ajans@hobaalive.net — ajans başvuruları
- reklam@hobaalive.net — reklam ve iş birlikleri
- gizlilik@hobaalive.net — veri ve hesap silme talepleri
- iletisim@hobaalive.net — genel iletişim

Her adresin dışarıdan posta alabildiğini ve kendi adresiyle yanıt gönderebildiğini test et. Alias kullanıyorsan ilgili gönderen adresi/izinleri ayrıca kontrol et. Sonra `mail-config.js` içindeki `HOBAA_DOMAIN_MAIL_READY = false` değerini `true` yap ve GitHub'a güncelle. Bu anahtar değiştirilene kadar iletişim sayfasındaki yeni adres düğmeleri eski `destek@mbluegame.com.tr` adresini kullanır; yeni adresler kurulum aşamasında olarak belirtilir. Eski hesap silme, veri silme ve gizlilik sayfalarındaki destek adresi de geçiş boyunca korunmuştur; eski posta kutusunun çalıştığını ayrıca doğrula. Yeni adresler çalışıyorsa yasal sayfalardaki e-postaları da sonraki geçişte güncelleyebilirsin.

Yalnızca gelen e-postaları başka bir kutuya yönlendirmek için alternatif: Cloudflare Email Routing (posta kutusu/webmail yerine geçmez). Zoho kullanacaksan bu alternatifi etkinleştirme.

Kaynaklar:
- https://www.zoho.com/mail/help/adminconsole/email-hosting-setup.html
- https://developers.cloudflare.com/email-service/get-started/route-emails/

## 3. Yayına geçiş kontrolü

- https://hobaalive.net/ ve https://www.hobaalive.net/ açılmalı; HTTPS geçerli olmalı.
- `/account-deletion.html`, `/data-deletion.html`, `/privacy.html`, `/terms.html`, `/contact.html`, `/app-ads.txt` herkese açık çalışmalı.
- Silme talepleri gerçek ve izlenen bir posta kutusuna ulaşmalı. Kullanıcılara hesap silme ve veri silme işlemleri gerçekten sağlanmalı.
- Google Play'deki mevcut mbluegame.com.tr bağlantılarını bu kontroller tamamlanmadan değiştirme. Veri güvenliği beyanlarının uygulamanın gerçek veri işlemleriyle uyumunu ayrıca kontrol et.
- app-ads.txt önceki siteden aynen kopyalandı. Reklam hesaplarının yetkili satıcı kayıtlarının doğruluğu yayıncının kontrolünde.
