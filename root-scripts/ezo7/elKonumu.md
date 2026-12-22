# ezo7.js — elKonumu() (satır 882)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function elKonumu(p, kalkik) {
    var q = konum(p);
    var l = bakis(p);

    var h = Math.sqrt(l.x*l.x + l.z*l.z);

    if (h < 0.001) h = 1;

    var sagX = l.z / h;
    var sagZ = -l.x / h;

    return {
        x: q.x + sagX * 0.42 + l.x * 0.2,
        y: q.y + (kalkik ? 2.30 : 1.78),
        z: q.z + sagZ * 0.42 + l.z * 0.2
    };
}
```
