# animasyonamasyali.js — üst seviye kod

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   FONKSİYONLAR
//   main       Animasyon paketini AÇAR / KAPATIR (kapatınca eski morph'una döner)
//   animTest   Tüm animasyonları sırayla (her biri ~3.5 sn) oynatır. Çakılma testinde
//              şimşekler de çarpar. Tekrar çalıştırınca durur.
//
//   ÖNEMLİ NOTLAR
//   * Animasyonlar Blockbuster MODEL morphlarında (blockbuster.alex / steve ve
//     CustomPose destekleyenler) çalışır. Vanilla mob morphlarında etki etmez.
//   * Bir şey ters görünüyorsa aşağıdaki SGN_ ayarlarından ilgili olanı -1 yap.
//   * Hız eşikleri sunucuna göre değişir: HIZ_GOSTER = true yap, uçarken ve
//     düşerken actionbar'daki hızlara bak, YUKSELIS_ESIK / DALIS_ESIK / SLAM_ESIK
//     değerlerini ona göre ayarla.
//   * Şimşekler GERÇEKTİR (yakındaki oyunculara/varlıklara hasar verir, yangın çıkarabilir).
//     Merkeze SIMSEK_YARICAP kadar uzakta çarparlar. Sadece efekt istersen
//     SIMSEK_GERCEK = false yap.
// =====================================================================
// ---------------------------------------------------
//  KİM KULLANABİLİR (script onun üstüne yazılıdır)
// ---------------------------------------------------
var SAHIP = "OyuncuAdi";
// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Animasyon güncelleme sıklığı (tick). 1 = en akıcı. Sunucu yavaşlarsa 2 yap
var GECIS_TICK = 8;           // Bir animasyondan diğerine yumuşak geçiş süresi (tick)
var TABAN_IDLE = false;       // true: beklerken karakterin KENDİ kol pozu korunur (false: Doom eller-arkada)
```
