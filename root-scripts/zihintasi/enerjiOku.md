# zihintasi.js — enerjiOku() (satır 195)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiOku(st)
{
    var e = num(st, "zt_e", AYAR.enerjiMax);

    if (!dongudeMi(st)) e = Math.min(AYAR.enerjiMax, e + (simdi() - num(st, "zt_et", simdi())) / 1000 * AYAR.yenilenmeSn);

    return e;
}
```
