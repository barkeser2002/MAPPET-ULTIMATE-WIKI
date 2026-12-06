# doom.js — blokIz() (satır 1381)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// s noktasindan d yonunde "uzun" blok icinde ilk blok: { t, nokta, blok } ya da null
function blokIz(w, s, d, uzun)
{
    try
    {
        var rt = w.rayTraceBlock(s.x, s.y, s.z, s.x + d.x * uzun, s.y + d.y * uzun, s.z + d.z * uzun);

        if (!rt || !rt.isBlock()) return null;

        var h = rt.getHitPosition();
        var b = rt.getBlock();
        var q = nokta(Number(h.x), Number(h.y), Number(h.z));

        return { t: mesafe(s, q), nokta: q, blok: nokta(Math.floor(Number(b.x)), Math.floor(Number(b.y)), Math.floor(Number(b.z))) };
    }
    catch (err) { return null; }
}
```
