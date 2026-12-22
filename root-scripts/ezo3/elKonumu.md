# ezo3.js — elKonumu() (satır 799)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function elKonumu(p) {
    var q = konum(p);
    var l = bakis(p);

    var h = Math.sqrt(l.x*l.x + l.z*l.z);

    if (h < 0.001) h = 1;

    var sagX = -l.z / h;
    var sagZ = l.x / h;

    return {
        x: q.x + sagX * 0.42 + l.x * 0.16,
        y: q.y + 2.15 + l.y * 0.15,
        z: q.z + sagZ * 0.42 + l.z * 0.16
    };
}
```
