# lokianimasyon.js — üst seviye kod

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
var YUKSELIS_ESIK = 0.28;     // Yukar\u0131 bu h\u0131zdan h\u0131zl\u0131ysa = y\u00fckseli\u015f
var DALIS_ESIK = 0.28;        // A\u015fa\u011f\u0131 bu h\u0131zdan h\u0131zl\u0131ysa = dal\u0131\u015f
var SLAM_ESIK = 0.40;         // Yere bu h\u0131zla (veya daha h\u0131zl\u0131) inerse = S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e (kopyalar + selam)
var SLAM_YUKSELIS_GEREK = false; // true: sadece h\u0131zla y\u00fckselip sonra \u00e7ak\u0131l\u0131rsan sihirli ini\u015f say\u0131l\u0131r
var KALKIS_TICK = 14;         // U\u00e7maya ba\u015flarken kalk\u0131\u015f animasyonu s\u00fcresi
var INIS_TICK = 10;           // Yumu\u015fak ini\u015f s\u00fcresi
var SLAM_TICK = 46;           // Sihirli ini\u015f animasyonunun s\u00fcresi (2.3 sn)
// Sahte kopyalar (yank\u0131lar)
var KOPYA_ADET = 3;           // Sihirli ini\u015fte ka\u00e7 sahte kopya belirsin
var KOPYA_YARICAP = 3.2;      // Kopyalar merkezden ka\u00e7 blok uzakta belirsin
var KOPYA_GECIKME = 5;        // \u0130lk kopya ini\u015ften ka\u00e7 tick sonra
var KOPYA_ARALIK = 6;         // Kopyalar aras\u0131 tick
var KOPYA_OMUR = 22;          // Her kopyan\u0131n g\u00f6r\u00fcnme s\u00fcresi (tick)
// Y\u00f6n i\u015faretleri: bir animasyon ters y\u00f6ne gidiyorsa ilgili de\u011feri -1 yap
var SGN_GOVDE = 1;            // +1: g\u00f6vde / u\u00e7u\u015f e\u011fimi \u00d6NE do\u011fru
var SGN_KOL = 1;              // +1: kollar "ileri" derken ger\u00e7ekten ileri
var SGN_KOL_Z = 1;            // +1: kollar "a\u00e7\u0131k" derken ger\u00e7ekten d\u0131\u015fa do\u011fru
var SGN_BACAK = 1;            // +1: bacaklar "ileri" derken ger\u00e7ekten ileri
var SGN_BANK = 1;             // +1: viraj al\u0131rken do\u011fru y\u00f6ne yatar
```
