# gojo_skills.js — lookBasis() (satır 179)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function lookBasis(look) {
    var lx = look.x, ly = look.y, lz = look.z;
    var hor = Math.sqrt(lx * lx + lz * lz);
    var rx, rz;
    if (hor < 0.001) { rx = 1; rz = 0; }
    else             { rx = lz / hor; rz = -lx / hor; }
    var ux = ly * rz;
    var uy = lz * rx - lx * rz;
    var uz = -ly * rx;
    return { lx: lx, ly: ly, lz: lz, rx: rx, ry: 0, rz: rz, ux: ux, uy: uy, uz: uz };
}
```
