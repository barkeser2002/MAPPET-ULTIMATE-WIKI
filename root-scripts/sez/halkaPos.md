# sez.js — halkaPos() (satır 290)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function halkaPos(S, i, n, r) {
    var a = (i / n) * TAU;
    return { x: Math.cos(a) * r, z: Math.sin(a) * r };
}
```
