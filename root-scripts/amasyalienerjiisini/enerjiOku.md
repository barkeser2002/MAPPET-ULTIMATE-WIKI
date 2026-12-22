# amasyalienerjiisini.js — enerjiOku() (satır 200)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// kalkan kapal\u0131yken enerji tembel\u00e7e dolar
function enerjiOku(st)
{
    var e = num(st, "eb_e", AYAR.enerjiMax);
    var t = num(st, "eb_et", simdi());

    if (kalkanDurumu(st) !== 1)
    {
        e = Math.min(AYAR.enerjiMax, e + (simdi() - t) / 1000 * AYAR.yenilenmeSn);
    }

    return e;
}
```
