# sez.js — pozAl() (satır 97)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozAl(p) {
    var x = 0, y = 64, z = 0;
    try { var q = p.getPosition(); if (q) { x = Number(q.x); y = Number(q.y); z = Number(q.z); } } catch (e) {}
    return { x: isNaN(x) ? 0 : x, y: isNaN(y) ? 64 : y, z: isNaN(z) ? 0 : z };
}
```
