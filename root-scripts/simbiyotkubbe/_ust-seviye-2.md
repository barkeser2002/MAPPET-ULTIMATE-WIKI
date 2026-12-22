# simbiyotkubbe.js — üst seviye kod

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//      yava\u015flama + donma hasar\u0131 uygulan\u0131r.
//   3) \u00c7\u00d6Z\u00dcLME (6 sn): kapat\u0131nca g\u00fcne\u015f yeniden do\u011far, zaman ve hava ESK\u0130 HAL\u0130NE d\u00f6ner.
//
//   G\u00dcVENL\u0130K: a\u00e7\u0131lmadan \u00f6nceki zaman / yaln\u0131z g\u00fcn d\u00f6ng\u00fcs\u00fc kural\u0131 / yaz yar\u0131\u015f\u0131 kaydedilir
//   ve kapan\u0131\u015fta geri verilir. A\u00e7\u0131lan her \u015fey kubbeAcil ile s\u0131f\u0131rlanabilir.
// =====================================================================
var AYAR = {
    sahipler: [],            // gücü kullanabilecek oyuncular (küçük harf). Boş = eşyası olan herkes
    muaf: [],                // hasar ALMAYACAK oyuncular (küçük harf). Gücü açan kişi her zaman muaftır
    yaraticiMuaf: true,      // creative / spectator oyuncular hasar almasın
    kararmaSn: 10,           // kararma sahnesi süresi (saniye)
    cozulmeSn: 6,            // kapanış sahnesi süresi (saniye)
    karanlikZaman: [0, 14500, 18000, 18000],   // seviye 1,2,3 için dünya saati
    hasarPlani: [[0, 0], [1, 3], [2, 2], [3, 2], [6, 2]],  // soğuk seviyesi: [hasar HP, aralık sn]
    hasarArtisi: true,       // hasar zamanla %20/dk artar (en fazla x3)
    sesAralikSn: 7           // ortam sesi aralığı (saniye)
};
var SS = "\u00a7";
var PT = {};
var FAZ_ADI = ["KAPALI", "KARARIYOR", "AKT\u0130F", "\u00c7\u00d6Z\u00dcL\u00dcYOR"];
// ---------------------------------------------------------------------
//  ARAY\u00dcZ (GUI)
// ---------------------------------------------------------------------
var W = 460, H = 306;
var TH = {
    bg: 0x07040d, panel: 0x0f0818, card: 0x170d26, card2: 0x22123a, border: 0x3b1f66,
```
