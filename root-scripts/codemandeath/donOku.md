# codemandeath.js — donOku() (satır 146)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
// "x,y,z,boyut" <-> nesne
function donOku(p) {
    var s = sGet(p, S_DON);
    if (!s) return null;
    var a = s.split(",");
    if (a.length < 3) return null;
    var o = { x: Number(a[0]), y: Number(a[1]), z: Number(a[2]), dim: a.length > 3 ? Number(a[3]) : 0 };
    if (isNaN(o.x) || isNaN(o.y) || isNaN(o.z)) return null;
    if (isNaN(o.dim)) o.dim = 0;
    return o;
}
```
