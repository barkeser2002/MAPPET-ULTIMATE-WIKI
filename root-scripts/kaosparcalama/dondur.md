# kaosparcalama.js — dondur() (satır 237)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  3B MATEMATİK: kutu \u00e7izimi i\u00e7in d\u00f6nd\u00fcrme
// ---------------------------------------------------------------------
function dondur(v, yaw, pitch, roll)
{
    var x = v[0], y = v[1], z = v[2], c, s, t;

    c = Math.cos(roll); s = Math.sin(roll); t = x * c - y * s; y = x * s + y * c; x = t;
    c = Math.cos(pitch); s = Math.sin(pitch); t = y * c - z * s; z = y * s + z * c; y = t;
    c = Math.cos(yaw); s = Math.sin(yaw); t = x * c + z * s; z = -x * s + z * c; x = t;

    return [x, y, z];
}
```
