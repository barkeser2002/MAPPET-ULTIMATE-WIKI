# trol.js — üst seviye kod

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// ==========================================
// TROL PANELİ - v1
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// Scripti çalıştırınca önce HEDEF seçme ekranı açılır: oyuncunun ismini yaz
// (baş harfler yeter) ya da çevrimiçi listeden seç. Sonra renkli, sekmeli
// TROL PANELİ açılır. Panel, sen kapatana ya da "Hedefi Değiştir"e basana kadar
// açık kalır; trolleri arka arkaya basabilirsin.
//
// SEKMELER
//   HAREKET : Havaya Fırlat, Levitation, Havada Asılı, Yavaşlat, Dondur, Zıplat,
//             Hızlandır, Geri İt, Yanıma Işınla, Ona Işınlan
//   GÖRÜNTÜ : Kör Et, Bulantı, Parlat, Görünmez, Ekran Sarsıntısı, Dönen Kamera
//   SES     : Creeper, Patlama, Zombi, Hayalet, Kapı Vuruşu, Gök Gürültüsü,
//             Enderman, Wither
//   MESAJ   : Sahte OP, Sahte Ban Uyarısı, Sahte Sunucu Kapanıyor, Korku Mesajı,
//             + yazdığın özel mesajı title veya sohbet olarak gönder
//   EĞLENCE : Havai Fişek, Kalp, Notalar, Sahte Yıldırım, Hotbar Karıştır, Sahte Ateş
//
// "Efektleri Temizle": hedefteki tüm efektleri kaldırır ve çalışan trol
// döngülerini (hotbar karıştırma, kamera vb.) durdurur.
//
// GÜVENLİK / SINIRLAR
//   - Panel sadece YETKILILER listesindekiler içindir.
//   - Tüm trol efektleri geçicidir ve zarar vermez: hasar, öldürme, envanter silme,
//     gerçek ban/kick yoktur. Yüksekten düşmeye neden olan trollerde hedefe kısa
//     süreli hasar koruması (Resistance) verilir (GUVENLI_DUSUS).
//   - "Sahte" mesajlar sadece hedefe görünür, gerçekten bir şey yapmaz.
//   - Ekran Sarsıntısı / Dönen Kamera: oyuncunun bakış yönü istemciden de
```
