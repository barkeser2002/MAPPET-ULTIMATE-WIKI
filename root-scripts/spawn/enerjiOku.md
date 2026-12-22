# spawn.js — enerjiOku() (satır 240)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiOku(st)
{
    var e = num(st, "hs_e", AYAR.enerjiMax);

    if (!dongudeMi(st)) e = Math.min(AYAR.enerjiMax, e + (simdi() - num(st, "hs_et", simdi())) / 1000 * AYAR.yenilenme);

    return e;
}
```
