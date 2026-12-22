# zamankontrol.js — gecilebilir() (satır 1181)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ZAMANI İLERİ ALMA (çarpışma duyarlı atılım)
// =====================================================================
function gecilebilir(dunya, x, y, z)
{
    try
    {
        var fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z);

        return !dunya.getBlock(fx, fy, fz).isOpaque() && !dunya.getBlock(fx, fy + 1, fz).isOpaque();
    }
    catch (err) { return true; }
}
```
