# ezo2.js — üst seviye kod

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YEŞİL İNİŞ PARTICLE — ABARTILI YEŞİL REDDUST (Mappet 1.12.2)
// =====================================================================
//  KULLANIM : Yukarıdan aşağı inişi kendin yaparken tetikle (main).
//  ÖZELLİK  : İniş ve yere değme anında aşırı yoğun yeşil reddust
//             partikülleri, halkalar, sütunlar ve kıvılcımlar çıkarır;
//             patlama/blok kırımı ise abartılmadan hafif tutulur.
// =====================================================================
var CONFIG = {
    sahip:         "OyuncuAdi",       // boş "" bırakırsan herkes kullanabilir
    takipSure:     22,       // yere inene kadar partikül takip süresi (tick)
    kirmaYaricap:  0,      // hafif blok kırımı (0 yaparsan hiç kırmaz)
    restoreTick:   80,       // kırılan bloklar kaç tick sonra geri gelsin
    hasar:         60,        // hafif çevre hasarı (0 = hasarsız)
    geriItme:      0.70      // hafif çevre itmesi
};
var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];
var SES = {
    hazir: "minecraft:entity.evocation_illager.prepare_summon",
    ruzgar: "minecraft:entity.enderdragon.flap",
    patla: "minecraft:entity.generic.explode",
    bas:   "minecraft:block.note.bass"
};
var T_RED = null;
```
