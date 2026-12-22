# spawnpelerin.js — enerjiOku() (satır 213)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiOku(st)
{
    var e = num(st, "lt_e", AYAR.enerjiMax);

    if (!dongudeMi(st)) e = Math.min(AYAR.enerjiMax, e + (simdi() - num(st, "lt_et", simdi())) / 1000 * AYAR.yenilenme);

    return e;
}
```
