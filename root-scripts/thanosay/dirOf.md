# thanosay.js — dirOf() (satır 188)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function dirOf(pl)
{
    // yatay bakis yonu (birim vektor)
    var l = pl.getLook();
    var h = Math.sqrt(l.x * l.x + l.z * l.z);

    if (h < 0.01) return {x: 0, z: 1};

    return {x: l.x / h, z: l.z / h};
}
```
