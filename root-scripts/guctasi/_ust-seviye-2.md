# guctasi.js — üst seviye kod

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   boot(c)    -> (iste\u011fe ba\u011fl\u0131) oyuncu giri\u015fi trigger'\u0131
//
//  G\u00dcVENL\u0130K: Arazi hasar\u0131 varsay\u0131lan KAPALIDIR (blok yok etmez). Oyunculara
//  hasar GUI'den kapat\u0131labilir. Hasar \u00e7arpan\u0131 ve t\u00fcm de\u011ferler ayarlanabilir.
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================
var CFG = {
    yetkililer: [],             // bo\u015f = scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r; isim yazarsan sadece onlar
    enerji: true,               // false = s\u0131n\u0131rs\u0131z enerji
    maxEnerji: 100,
    yenilenme: 4,               // saniyede enerji
    maliyet: {pn: 10, bm: 22, sl: 35, ov: 6, nv: 70},   // yumruk, \u0131\u015f\u0131n (sn), yer par\u00e7alama, a\u015f\u0131r\u0131 y\u00fckleme (sn), nova
    menzil: 60,                 // \u0131\u015f\u0131n / hedefleme menzili (blok)
    hasarCarpan: 100,           // t\u00fcm hasarlara uygulanan y\u00fczde
    arazi: false,               // true: patlamalar bloklar\u0131 da yok eder
    oyuncular: true,            // oyunculara da hasar versin mi
    yumrukHasar: 80,
    isinHasar: 14,              // \u0131\u015f\u0131n\u0131n her vuru\u015fu (2 tick'te bir)
    yerHasar: 120,
    novaHasar: 400
};
var NS = "ps.";
var PURPLE = "dragonbreath";
// sabit, dengeli dagilmis kure noktalari
var SPH = [];
(function ()
{
    var n = 120;
    for (var i = 0; i < n; i++)
    {
        var y = 1 - 2 * (i + 0.5) / n;
        var r = Math.sqrt(1 - y * y);
        var a = i * 2.399963;
        SPH.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
})();
```
