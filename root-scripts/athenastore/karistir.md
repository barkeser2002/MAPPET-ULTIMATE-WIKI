# athenastore.js — karistir() (satır 398)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function karistir(c1, c2, t)
{
    var r = Math.round(((c1 >> 16) & 255) * (1 - t) + ((c2 >> 16) & 255) * t);
    var g = Math.round(((c1 >> 8) & 255) * (1 - t) + ((c2 >> 8) & 255) * t);
    var b = Math.round((c1 & 255) * (1 - t) + (c2 & 255) * t);

    return argb(0xFF, (r << 16) | (g << 8) | b);
}
```
