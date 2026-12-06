# Rehber: Scriptten script çağırma ve veri aktarma

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](scriptten-script-cagirma.md)

```javascript
try { p.executeScript("efekt.js", "patlat"); }
catch (e) { mappet.getLogger().error("efekt.js calismadi: " + e); }
```

Ortak işlevler için daha temiz yol kütüphanedir: yardımcıları tek bir scripte koy, kullanan scriptin ayarlarında o scripti kütüphane olarak ekle. Kütüphanenin kodu scriptin başına eklenir ve işlevleri doğrudan çağrılır, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).

Hangisi ne zaman:

- Aynı dosyada başka işlev: doğrudan çağır ya da gecikmeliyse `c.scheduleScript("islev", tick)`.
- Başka dosyada, bağımsız bir özellik (menü açma, oyun başlatma): `executeScript`.
- Başka dosyada, sık kullanılan yardımcılar: kütüphane.
- Oyun içinden, komut bloğundan ya da konsoldan: `/mp script exec`.

Dikkat edilecekler:

- Script adı dosya adıyla birebir aynı yazılır. Ad yanlışsa hiçbir şey çalışmaz ve hata da çıkmaz; komutla denerken sonucu sına, bkz. [komut çalıştırma](komut-calistirma.md).
- İki script birbirini çağırıyorsa sonsuz döngüye dikkat et.
- `/mp script exec` yetkili komuttur; oyuncuların tıklayacağı düğmelere koyma. Onun yerine sohbet öneki kullan.

Kaynak scriptler: `sandikbypolat.js`, `2048.js`, `arcade.js`, `ZorlaBakis.js`, `lokiiluzyontick.js`
