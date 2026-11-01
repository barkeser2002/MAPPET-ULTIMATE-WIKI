# gojo_skills.js — domeShell() (satır 204)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function domeShell(world, name, cx, cy, cz, R, latBands, twist) {
    for (var i = 1; i < latBands; i++) {
        var phi = (i / latBands) * Math.PI - Math.PI / 2; // -90° .. +90°
        var rr  = R * Math.cos(phi);
        var yy  = cy + R * Math.sin(phi);
        var per = Math.max(6, Math.floor(rr * 2.2));
        for (var j = 0; j < per; j++) {
            var a = (j / per) * Math.PI * 2 + twist + i * 0.35;
            var x = cx + Math.cos(a) * rr;
            var z = cz + Math.sin(a) * rr;
            spawnFx(world, name, x, yy, z, 1, 0, 0, 0, 0);
        }
    }
}
```
