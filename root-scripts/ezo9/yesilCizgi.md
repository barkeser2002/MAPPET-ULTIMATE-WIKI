# ezo9.js — yesilCizgi() (satır 156)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilCizgi(w, ax, ay, az, bx, by, bz, adim, n, j) {
    var dx = bx - ax, dy = by - ay, dz = bz - az;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (len < 0.05) return;
    var steps = Math.max(1, Math.floor(len / adim));
    for (var i = 0; i <= steps; i++) {
        var k = i / steps;
        yesil(w, ax + dx * k, ay + dy * k, az + dz * k, n, j);
    }
}
```
