# asdasdasdad.js — sarmalCiz() (satır 262)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function sarmalCiz(c, h, yaricap, adet, donus) {
    try {
        var po = h.getPosition();
        var w = dunya(c, h);
        var pt = mappet.getParticleType("smoke");
        for (var i = 0; i < adet; i++) {
            var a = (i / adet) * Math.PI * 2 + donus;
            w.spawnParticles(pt, true, po.x + Math.cos(a) * yaricap, po.y + 0.5 + (i % 3) * 0.6, po.z + Math.sin(a) * yaricap, 2, 0.1, 0.2, 0.1, 0);
        }
    } catch (e) {}
}
```
