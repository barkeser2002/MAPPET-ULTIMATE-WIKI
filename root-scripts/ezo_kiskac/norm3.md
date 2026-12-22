# ezo_kiskac.js — norm3() (satır 86)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function norm3(x, y, z) {
    var l = Math.sqrt(x * x + y * y + z * z);
    if (l < 0.0001) return { x: 0, y: 0, z: 1 };
    return { x: x / l, y: y / l, z: z / l };
}
```
