# doom.js — sagVek() (satır 257)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bakisa gore sag vektor (yatay)
function sagVek(l)
{
    var d = Math.sqrt(l.x * l.x + l.z * l.z);

    if (d < 0.001) return { x: 1, y: 0, z: 0 };

    return { x: -l.z / d, y: 0, z: l.x / d };
}
```
