# zamankontrol.js — üst seviye kod

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   ZAMAN KONTROL MERKEZİ  v3.1   (Mappet Script)  -  SADE ARAYÜZ
//
//   Zamanı durdur / aç / geri sar / ileri at / yavaşlat / hızlandır.
//   Zamangaç: yakındaki oyuncu ve NPC'lerin hareket geçmişini kaydeder.
//
//   v3.1: Arayüz sadeleştirildi. Artık sadece 2 ekran var:
//     ANA EKRAN : Durdur / Aç, Geri Sar, İleri At, Zaman Hızı (hepsi tek ekranda)
//     AYARLAR   : yarıçap, kısa anahtarlar, etkilenmeyenler, acil sıfırla
//
//   KURULUM
//   -------
//   main      -> Paneli açar (eşya / komut / tuş)         [ZORUNLU]
//   handler   -> Panel işleyicisi (otomatik kullanılır)
//   zsGiris   -> (isteğe bağlı) Oyuncu girişi tetikleyicisi: takılı kalmış hız/kilidi temizler
//
//   Hızlı tuşlar (isteğe bağlı): zsDurdur, zsAc, zsGeriHizli, zsAcil
//
//   NOT: İlk açılışta şifre sorulur (tek seferlik, kalıcı yetki).
// =====================================================================
var YARICAP_VARSAYILAN = 30;          // etki yarıçapı (panelden değiştirilebilir)
var KAYIT_ARALIGI_TICK = 2;           // zamangaç kayıt aralığı (1 kare = 2 tick)
var MAKS_KAYIT = 1200;                // kare sayısı: 1200 kare = 2 dakikalık geçmiş
var KARE = 9;                         // bir karedeki sayı adedi
var MORPH_YOK = "__yok__";
var MORPH_KONTROL_ARALIGI = 5;        // morph her 5 karede bir kontrol edilir
// kare alanları
var F_X = 0, F_Y = 1, F_Z = 2, F_PITCH = 3, F_YAW = 4, F_YAWHEAD = 5, F_HP = 6, F_DIM = 7, F_T = 8;
var DONMA_SURESI_TICK = 72000;        // felç efekti süresi (zaman açılınca kaldırılır)
var PARALIZ = "ebwizardry:paralysis";
```
