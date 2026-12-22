# soldierboy.js — zemin() (satır 281)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function zemin(w, x, y, z)
{
    for (var dy = 0; dy <= 12; dy++)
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
