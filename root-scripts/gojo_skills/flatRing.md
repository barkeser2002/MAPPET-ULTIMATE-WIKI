# gojo_skills.js — flatRing() (satır 220)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function flatRing(world, name, cx, cy, cz, R, pts, twist) {
    for (var i = 0; i < pts; i++) {
        var a = (i / pts) * Math.PI * 2 + twist;
        spawnFx(world, name, cx + Math.cos(a) * R, cy, cz + Math.sin(a) * R, 1, 0, 0, 0, 0);
    }
}
```
