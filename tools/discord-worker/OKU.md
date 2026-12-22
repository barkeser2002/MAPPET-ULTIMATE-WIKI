# Discord Worker'ı

Bootcamp'teki isteğe bağlı Discord girişinin sunucu tarafı. Cloudflare Workers'ta çalışır, ücretsiz plan yeter, ayrı bir sunucu ya da sürekli açık bir bot programı gerekmez.

Ne yapar:

- Giriş yapanı Discord sunucusuna katar, **Öğrenci** rolünü verir ve hoş-geldin kanalında karşılar. Davet bağlantısıyla gelenleri de iki dakikada bir bakıp karşılar.
- Bitirilen ders adımlarını kişinin Discord numarasıyla D1 veritabanında saklar; tarayıcıdakiyle birleştirir, hiç eksiltmez.
- Seviyesini bitirene **Çırak**, **Kalfa** ya da **Usta** rolünü verir ve `kutlama` kanalında (şu an hoş-geldin) kutlar.

Site tarafı `tools/site/tema/discord.js`. Adresler ve davet bağlantısı `tools/site/discord.json` içinde: `giris` boşsa giriş düğmesi ve hatırlatma penceresi siteye hiç konmaz.

## Gizli anahtarlar

`DISCORD_BOT_TOKEN` ve `DISCORD_CLIENT_SECRET` yalnız Cloudflare'de durur: Workers & Pages > mappet-discord > Settings > Variables and Secrets > Add > tür **Secret**. Bu depoya, siteye, sohbete ya da ekran görüntüsüne yazılmaz. Token'ı ele geçiren, botun sunucudaki bütün yetkilerini kullanabilir. Sızdığını düşünürsen [Discord uygulama sayfasında](https://discord.com/developers/applications) sıfırla ve yenisini Cloudflare'e gir. Client Secret değişince herkesin oturumu kapanır, ilerleme durur.

`wrangler.jsonc` içindeki numaralar (uygulama, sunucu, rol, kanal) gizli değildir.

## Kurulum

1. Cloudflare > Workers & Pages > Create > GitHub deposunu seç. Kök klasör `tools/discord-worker`, build komutu `node --test sina.mjs`, deploy komutu `npx wrangler deploy`. Veritabanı ve `mappet-discord.bariskeser.com` adresi ilk yayında kendiliğinden açılır.
2. Settings > Build: izlenen yol `tools/discord-worker/*`, main dışındaki dallar kapalı.
3. İki gizli anahtarı gir.
4. Discord uygulamasında OAuth2 > Redirects: `https://mappet-discord.bariskeser.com/geri`
5. `https://mappet-discord.bariskeser.com/` "Ayarların hepsi girilmiş" demeli. Sonra `tools/site/discord.json` içinde `giris` alanına bu adres yazılır (sonda `/` olmadan).

Botun sunucudaki yetkileri: Kanalları Gör, Mesaj Gönder, Mesaj Geçmişini Oku, Davet Oluştur, Rolleri Yönet. Yönetici yetkisi gerekmez. Bot rolü, verdiği rollerin üstünde durmalı.

## Seviye rolüne ne kadar güvenilir

Dersler ziyaretçinin tarayıcısında denetlenir. "Bitirdim" bilgisi bu yüzden taklit edilebilir; tarayıcı araçlarını bilen biri dersi yapmadan rol alabilir. Rolleri süs olarak kullan: yetki ya da özel kanal bağlama. Bot, yönetim yetkisi taşıyan bir rolü zaten vermez.

## Deneme

```
node --test tools/discord-worker/sina.mjs
```

Gerçek Discord'a bağlanmaz. Hatalar Cloudflare'de Worker'ın Logs sekmesine düşer.
