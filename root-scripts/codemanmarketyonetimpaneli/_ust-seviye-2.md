# codemanmarketyonetimpaneli.js — üst seviye kod

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
var SLOT = [];
for (var i0 = 0; i0 < PANEL_CFG.slotSayisi; i0++) {
    SLOT.push({ x: 13 + (i0 % 2) * 99, y: 53 + Math.floor(i0 / 2) * 28, w: 97, h: 26 });
}

// Buton tanimlari: id -> { x,y,w,h, etiket, tur, deger }
var BTN = [
    { id: "ky_elde", x: 226, y: 88, w: 112, h: 18, et: "ELDEKI ITEMI KOY", arka: 0x5a189a },
    { id: "ky_bos", x: 342, y: 88, w: 60, h: 18, et: "TEMIZLE", arka: 0x3a1020 }
];
(function () {
    var f = [["+1", 1], ["+5", 5], ["+10", 10], ["-1", -1], ["-5", -5], ["=10", "=10"]];
    var s = [["+1", 1], ["+3", 3], ["+5", 5], ["-1", -1], ["-3", -3], ["=3", "=3"]];
    for (var i = 0; i < 6; i++) {
        BTN.push({ id: "ky_f" + i, x: 226 + i * 29.6, y: 126, w: 28, h: 16, et: f[i][0], tur: "fiyat", deger: f[i][1], arka: f[i][1] > 0 ? 0x124227 : (f[i][1] < 0 ? 0x1f0e38 : 0x5a189a) });
        BTN.push({ id: "ky_k" + i, x: 226 + i * 29.6, y: 162, w: 28, h: 16, et: s[i][0], tur: "stok", deger: s[i][1], arka: s[i][1] > 0 ? 0x5a189a : (s[i][1] < 0 ? 0x1f0e38 : 0x3a1020) });
    }
})();
var BTN_ID = {};
for (var b0 = 0; b0 < BTN.length; b0++) BTN_ID[BTN[b0].id] = BTN[b0];

var SECIM = {};
var DURUM = {};
var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2 };
```
