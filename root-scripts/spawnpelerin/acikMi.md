# spawnpelerin.js — acikMi() (satır 283)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function acikMi(w, x, y, z)
{
    try { return String(w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)).getBlockId()) === "minecraft:air"; }
    catch (err) { return true; }
}
```
