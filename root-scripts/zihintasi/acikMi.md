# zihintasi.js — acikMi() (satır 868)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TUTMA ADIMLARI
// ---------------------------------------------------------------------
function acikMi(w, x, y, z)
{
    try { return String(w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)).getBlockId()) === "minecraft:air"; }
    catch (err) { return true; }
}
```
