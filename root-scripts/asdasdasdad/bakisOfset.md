# asdasdasdad.js — bakisOfset() (satır 177)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakisOfset(h, mesafe) {
    try {
        var look = h.getLookVec();
        return { x: look.x * mesafe, z: look.z * mesafe };
    } catch (e) {
        var a = Math.random() * Math.PI * 2;
        return { x: Math.cos(a) * mesafe, z: Math.sin(a) * mesafe };
    }
}
```
