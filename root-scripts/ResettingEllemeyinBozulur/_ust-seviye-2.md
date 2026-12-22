# ResettingEllemeyinBozulur.js — üst seviye kod

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//  Not: Sunucu yeniden başlayınca döngü durur; yukarıdaki tetikleyiciler bağlıysa otomatik yeniden başlar.
// =====================================================
var SAHIP = "OyuncuAdi";             // SADECE bu kişi açıp kapatabilir (büyük/küçük harf fark etmez). Boş bırakırsan KİMSE açamaz.
var SAHIP_UUID = "";             // ÖNERİLİR: OyuncuAdi'ın UUID'si (örn. "069a79f4-44e9-4726-a5be-fca90e38aaf5").
                                 // Doluysa, ismi aynı olsa bile UUID'si farklı biri AÇAMAZ/KAPATAMAZ.
                                 // Boşsa: scripti ilk açtığında sohbette UUID'ni yazar, onu buraya yapıştır.
var KONTROL_TICK = 4;            // Kaç tick'te bir kontrol edilsin (4 = saniyede 5 kez)
var MAKS_GECMIS = 20;            // Bir oyuncu için tutulacak en fazla morph kaydı
var SILME_DAKIKA = 60;           // Kaç dakikada bir tüm geçmişler otomatik silinsin (0 = kapalı)
var NABIZ_ASIMI_MS = 10000;      // Döngü bu kadar süredir yazmıyorsa "kapalı" sayılır (sunucu çok kasarsa kapatma açma sanılmasın diye 10 sn)
var MORPH_YOK = "__yok__";       // Script 2 ile AYNI olmalı
// Sunucu geneli state anahtarları
var K_AKTIF = "mh_g_aktif";
var K_KIMLIK = "mh_g_kimlik";
var K_NABIZ = "mh_g_nabiz";
var K_SILME = "mh_g_silme";      // son silme zamanı (ms)
var K_SAHIP = "mh_g_sahip";      // kaydi acan oyuncu (otomatik silme bildirimi ona gider)
var K_KALICI = "mh_g_kalici";    // 1 = bir kez acildi, ARTIK ASLA KAPANMAZ (sunucu yeniden baslasa da tekrar baslar)
var K_HABER = "mh_g_haber";      // 1 = otomatik yeniden baslatildi, sahibe haber verilecek
```
