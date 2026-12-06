# test.js — galeriNormalize() (satır 833)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriNormalize(g, i) {
    if (!g || typeof g !== "object") return null;
    if (!g.id) g.id = uid("img");
    if (!g.ad) g.ad = "Cizim " + (i + 1);
    if (!gridGecerli(g.grid)) g.grid = bosTuval();
    if (!g.tarih) g.tarih = tarihStr();
    if (!g.saat) g.saat = "00:00";
    if (typeof g.ts !== "number" || isNaN(g.ts)) g.ts = nowMs() - (i || 0) * 1000;
    return g;
}
```
