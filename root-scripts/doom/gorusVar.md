# doom.js — gorusVar() (satır 1651)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// a ile b arasinda blok var mi
function gorusVar(w, a, b)
{
    var u = mesafe(a, b);

    if (u < 0.2) return true;

    return blokIz(w, a, { x: (b.x - a.x) / u, y: (b.y - a.y) / u, z: (b.z - a.z) / u }, u) === null;
}
```
