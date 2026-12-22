# asdasdasdad.js — halkaCiz() (satır 249)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  PARTİKÜL YARDIMCILARI
// ---------------------------------------------------------------------
function halkaCiz(c, h, yaricap, adet, tip) {
    try {
        var po = h.getPosition();
        var w = dunya(c, h);
        var pt;
        try { pt = mappet.getParticleType(tip || "smoke"); } catch (e) { pt = mappet.getParticleType("smoke"); }
        for (var i = 0; i < adet; i++) {
            var a = (i / adet) * Math.PI * 2;
            w.spawnParticles(pt, true, po.x + Math.cos(a) * yaricap, po.y + 1, po.z + Math.sin(a) * yaricap, 2, 0.1, 0.4, 0.1, 0);
        }
    } catch (e) {}
}
```
