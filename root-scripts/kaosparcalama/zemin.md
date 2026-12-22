# kaosparcalama.js — zemin() (satır 371)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BA\u015eLATMA / KULLANMA
// ---------------------------------------------------------------------
function zemin(w, x, y, z)
{
    for (var dy = 0; dy <= 10; dy++)
    {
        var yy = Math.floor(y) - dy;

        try
        {
            if (String(w.getBlock(Math.floor(x), yy, Math.floor(z)).getBlockId()) !== "minecraft:air") return yy + 1;
        }
        catch (err) { return y; }
    }

    return y;
}
```
