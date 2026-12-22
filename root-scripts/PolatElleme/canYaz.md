# PolatElleme.js — canYaz() (satır 43)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function canYaz(p, can)
{
    if (can <= 0) return;

    try
    {
        var e = p.getMinecraftEntity();
        var max = Number(e.func_110138_aM());

        e.func_70606_a(Math.min(can, max));
    }
    catch (err) {}
}
```
