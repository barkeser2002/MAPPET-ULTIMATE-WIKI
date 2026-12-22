# spatial_interference.js — muafMi() (satır 638)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ / ÇIKIŞ
// ---------------------------------------------------
function muafMi(p)
{
    try { return Number(p.getStates().getNumber(P_MUAF)) === 1; }
    catch (err) { return false; }
}
```
