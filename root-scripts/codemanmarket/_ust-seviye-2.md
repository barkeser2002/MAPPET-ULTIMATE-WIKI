# codemanmarket.js — üst seviye kod

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
for (var i0 = 0; i0 < MARKET_CFG.slotSayisi; i0++) {
    SLOT.push({ x: 13 + (i0 % 2) * 99, y: 53 + Math.floor(i0 / 2) * 28, w: 97, h: 26 });
}
var B_AL = { x: 226, y: 168, w: 176, h: 22 };

var SECIM = {};  // oyuncu -> secili slot index
var DURUM = {};  // oyuncu -> durum mesaji
var GORULEN = {}; // oyuncu -> ekranda gosterilen urunun imzasi
var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2 };
// =====================================================================
//  ENVANTER (0-35 ana envanter, 40 sol el; 36-39 zirh dokunulmaz)
// =====================================================================
var PARA_SLOTLARI = (function () { var a = []; for (var i = 0; i < 36; i++) a.push(i); a.push(40); return a; })();
```
