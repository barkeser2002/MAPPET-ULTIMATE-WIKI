# IstanbulBeyefendisi.js — üst seviye kod

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   * Hiz esikleri sunucuna gore degisir: HIZ_GOSTER = true yap, esikleri ayarla.
// =====================================================================
// ---------------------------------------------------
//  KIM KULLANABILIR
//  Bos liste = scripti calistiran herkes. Isim yazarsan sadece onlar kullanir.
//  Ornek: var SAHIPLER = ["OyuncuAdi"];
// ---------------------------------------------------
var SAHIPLER = [];
// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Animasyon guncelleme sikligi (tick). Sunucu yavaslarsa 2 yap
var GECIS_TICK = 10;          // Bir animasyondan digerine yumusak gecis suresi (tick)
var TABAN_IDLE = false;       // true: beklerken karakterin KENDI kol pozu korunur
// "Eller arkada" durusu (kol donusu, derece)
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;
// Hiz esikleri (blok/tick)
var HOVER_ESIK = 0.05;
var KOSU_ESIK = 0.25;
var HIZLI_ESIK = 0.62;
var YUKSELIS_ESIK = 0.28;
var DALIS_ESIK = 0.28;
var SLAM_ESIK = 0.40;            // Yere bu hizla inerse = beyefendi selami
var SLAM_YUKSELIS_GEREK = false;
var KALKIS_TICK = 14;
var INIS_TICK = 10;
var SLAM_TICK = 46;              // Selam animasyonunun suresi (2.3 sn)
// Yon isaretleri: bir animasyon ters yone gidiyorsa ilgili degeri -1 yap
var SGN_GOVDE = 1;
var SGN_KOL = 1;
var SGN_KOL_Z = 1;
var SGN_BACAK = 1;
var SGN_BANK = 1;
var EFEKT = true;             // Parcacik efektleri (ince altin parilti, hafif bulut)
var SES = true;               // Sesler
var HIZ_GOSTER = false;
var DEBUG = false;
var YEDEK_MORPH = '';
var K_AKTIF = "bey_aktif";
var K_LOOP = "bey_loop";
```
