# amasyalienerjiisini.js — par() (satır 150)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// d\u00fcnyaya par\u00e7ac\u0131k (yak\u0131ndaki herkes g\u00f6r\u00fcr)
function par(w, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}
```
