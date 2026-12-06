# doom.js — par() (satır 319)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function par(w, isim, x, y, z, n, dx, dy, dz, hiz)
{
    if (!CFG.partikul) return;

    var t = ptip(isim);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}
```
