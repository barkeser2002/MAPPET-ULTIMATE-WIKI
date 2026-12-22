# sonsuzlukeldiveni.js — par() (satır 166)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function par(w, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}
```
