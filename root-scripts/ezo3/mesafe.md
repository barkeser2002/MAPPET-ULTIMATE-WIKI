# ezo3.js — mesafe() (satır 121)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesafe(a, b) {
    var x = a.x - b.x;
    var y = a.y - b.y;
    var z = a.z - b.z;

    return Math.sqrt(x*x + y*y + z*z);
}
```
