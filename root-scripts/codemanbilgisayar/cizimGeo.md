# codemanbilgisayar.js — cizimGeo() (satır 2544)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizimGeo(L) {
    var TW = clamp(R(L.cw * 0.2), 86, 112);
    var ustH = 22;
    var alanX = L.cx + TW + 6, alanW = L.cw - TW - 6;
    var bilgi = alanW > 420;
    var cwMax = alanW - (bilgi ? 96 : 0) - 8;
    var s = clamp(Math.floor(Math.min(cwMax / CONFIG.tuvalW, (L.ch - ustH - 8) / CONFIG.tuvalH)), 3, 16);
    var gw = s * CONFIG.tuvalW, gh = s * CONFIG.tuvalH;
    var tx = alanX + R((alanW - (bilgi ? 96 : 0) - gw) / 2);
    var ty = L.cy + ustH + R((L.ch - ustH - gh) / 2);
    return { TW: TW, ustH: ustH, alanX: alanX, alanW: alanW, bilgi: bilgi, s: s, x: tx, y: ty, w: gw, h: gh };
}
```
