# RadrasyonPatlamasiPolat.js — hucre() (satır 370)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sütun ızgarasındaki idx. hücrenin x/z konumu
function hucre(idx, n, r, cx, cz)
{
    var dzi = Math.floor(idx / n);
    var dxi = idx - dzi * n;

    return { x: cx + dxi - r, z: cz + dzi - r, dx: dxi - r, dz: dzi - r };
}
```
