# doom.js — dolu() (satır 1522)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function dolu(w, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
        var b = w.getBlock(bx, by, bz);

        if (b.isAir()) return false;

        return !!b.hasCollision(w, bx, by, bz);
    }
    catch (err) { return false; }
}
```
