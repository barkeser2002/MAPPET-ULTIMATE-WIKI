# guas.js — üst seviye kod

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
//  Her guc icin: basla (aktif edilince bir kere), tikla (periyodik,
//  guc aktif oldugu surece tekrar tekrar), dur (kapatilinca bir kere).
//  "ani: true" isaretli gucler toggle degildir, her tiklamada bir kerelik
//  patlama / aksiyon tetiklenir.
//
//  Potion ID referansi (vanilla 1.12.2 /effect komutu):
//  1 Hiz, 2 Yavaslik, 5 Guc, 7 Anlik Hasar, 8 Ziplama, 10 Yenilenme,
//  11 Direnc, 12 Ates Direnci, 13 Su Alti Nefes, 16 Gece Gorusu,
//  23 Doygunluk, 24 Parlama (Glowing)
// =====================================================================
var GUC_DURUM = { guc: -1 };
// =====================================================================
//  MENU (gorsel kisim degismedi)
// =====================================================================
```
