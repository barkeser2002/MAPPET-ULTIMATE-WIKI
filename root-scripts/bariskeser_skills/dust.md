# bariskeser_skills.js — dust() (satır 2125)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function dust(w, x, y, z, rgb, n, spread) {
    var t = mappet.getParticleType("reddust");
    if (!t) return;
    if (!n) n = 1;
    if (spread == null) spread = 0.2;
    var r = rgb[0] <= 0 ? 0.001 : rgb[0];   // 0 = vanilla'da tam kırmızı olur, 0.001 ile engelle
    for (var i = 0; i < n; i++) {
        var ox = x + (Math.random() - 0.5) * 2 * spread;
        var oy = y + (Math.random() - 0.5) * 2 * spread;
        var oz = z + (Math.random() - 0.5) * 2 * spread;
        w.spawnParticles(t, true, ox, oy, oz, 0, r, rgb[1], rgb[2], 1);
    }
}
```
