# codemanbilgisayar.js — galeriAl() (satır 705)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriAl(p) {
    var k = "pc_gallery_" + lk(pName(p));
    var arr = yukle(k, null);
    if (!diziMi(arr)) { arr = []; ONB[k] = arr; return arr; }
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var g = arr[i];
        if (!g || typeof g !== "object") { arr.splice(i, 1); i--; deg = true; continue; }
        if (typeof g.px !== "string") { g.px = griddenPx(g.grid, CONFIG.tuvalW, CONFIG.tuvalH); delete g.grid; deg = true; }
        if (!g.id) { g.id = uid("img"); deg = true; }
        if (!g.ad) { g.ad = "Cizim " + (i + 1); deg = true; }
        if (typeof g.ts !== "number") { g.ts = nowMs() - i * 1000; deg = true; }
    }
    if (deg) kaydet(k, arr);
    return arr;
}
```
