# ezo7.js — omuzKonumu() (satır 900)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function omuzKonumu(p) {
    var q = konum(p);
    var l = bakis(p);

    var h = Math.sqrt(l.x*l.x + l.z*l.z);
    if (h < 0.001) h = 1;

    return {
        x: q.x + l.z / h * 0.27,
        y: q.y + 1.43,
        z: q.z - l.x / h * 0.27
    };
}
```
