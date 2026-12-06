# codemanbilgisayar.js — hesapGeo() (satır 2999)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function hesapGeo(L) {
    var w = Math.min(L.cw, 220), x = L.cx + (L.cw >= 420 ? 4 : R((L.cw - w) / 2));
    var ekH = 36;
    var tusH = Math.floor((L.ch - ekH - 8 - 4 * 3) / 5);
    return { x: x, y: L.cy, w: w, ekH: ekH, tusH: Math.min(tusH, 32) };
}
```
