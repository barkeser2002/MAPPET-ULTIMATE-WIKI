# spawnpelerin.js — zmAdim() (satır 1004)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// \u0131skalayan zincir: uzan\u0131p geri \u00e7ekilir
function zmAdim(p, w, rec, now, tt)
{
    var el = (now - rec.t0) / 1000;

    if (el > 0.6) return false;

    var k = el < 0.3 ? el / 0.3 : 1 - (el - 0.3) / 0.3;
    var a = elKonum(p);
    var b = [lerp(a[0], rec.ax, k), lerp(a[1], rec.ay, k), lerp(a[2], rec.az, k)];

    zincirCiz(w, a, b, tt, 0.3 * (1 - k));

    return true;
}
```
