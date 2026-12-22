# simbiyotkubbe.js — par() (satır 131)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// oyuncuya \u00f6zel par\u00e7ac\u0131k (sadece o g\u00f6r\u00fcr; sunucuya bindirmez)
function par(p, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { p.getWorld().spawnParticles(p, t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}
```
