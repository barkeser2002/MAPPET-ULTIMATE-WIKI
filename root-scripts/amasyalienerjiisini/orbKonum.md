# amasyalienerjiisini.js — orbKonum() (satır 628)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  G\u00d6RSEL: k\u00fcreler, i\u015faretler, i\u015f\u0131n, darbe
// ---------------------------------------------------------------------
function orbKonum(pos, i, n, tt)
{
    var ang = tt * 0.11 + i * (Math.PI * 2 / n);

    return { x: pos.x + Math.cos(ang) * 1.15, y: pos.y + 1.85 + Math.sin(tt * 0.2 + i * 1.7) * 0.12, z: pos.z + Math.sin(ang) * 1.15 };
}
```
