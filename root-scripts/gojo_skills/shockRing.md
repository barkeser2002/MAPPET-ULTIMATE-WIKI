# gojo_skills.js — shockRing() (satır 191)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function shockRing(world, basis, cx, cy, cz, radius, morph, exp, twist) {
    var pts = 12;
    for (var i = 0; i < pts; i++) {
        var a = (i / pts) * Math.PI * 2 + twist;
        var ca = Math.cos(a), sa = Math.sin(a);
        var x = cx + (basis.rx * ca + basis.ux * sa) * radius;
        var y = cy + (basis.uy * sa) * radius;
        var z = cz + (basis.rz * ca + basis.uz * sa) * radius;
        world.displayMorph(morph, exp, x, y, z, (a * 180 / Math.PI), 0, 96, null);
    }
}
```
