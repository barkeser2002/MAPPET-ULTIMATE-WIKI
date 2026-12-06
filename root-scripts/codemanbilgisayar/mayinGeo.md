# codemanbilgisayar.js — mayinGeo() (satır 3122)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mayinGeo(L, my) {
    var ustH = 22;
    var s = clamp(Math.floor(Math.min((L.cw - 8) / my.w, (L.ch - ustH - 6) / my.h)), 8, 20);
    var gw = s * my.w, gh = s * my.h;
    return { s: s, x: L.cx + R((L.cw - gw) / 2), y: L.cy + ustH + R((L.ch - ustH - gh) / 2), w: gw, h: gh, ustH: ustH };
}
```
