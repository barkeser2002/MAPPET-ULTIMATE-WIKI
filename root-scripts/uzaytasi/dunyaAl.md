# uzaytasi.js — dunyaAl() (satır 217)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function dunyaAl(c, dim)
{
    try
    {
        var w = c.getServer().getWorld(Number(dim));

        if (w !== null && w !== undefined) return w;
    }
    catch (err) {}

    return c.getWorld();
}
```
