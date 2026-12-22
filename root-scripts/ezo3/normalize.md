# ezo3.js — normalize() (satır 107)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function normalize(x, y, z) {
    var d = Math.sqrt(x*x + y*y + z*z);

    if (d < 0.0001) {
        return { x: 0, y: 0, z: 0 };
    }

    return {
        x: x / d,
        y: y / d,
        z: z / d
    };
}
```
