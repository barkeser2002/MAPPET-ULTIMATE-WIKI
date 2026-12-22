# spatial_interference.js — bolgeCikis() (satır 1833)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function bolgeCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        mappet.set("si_reg_" + String(p.getName()), "0");
    }
    catch (err)
    {
        hataBildir(c, "bolgeCikis", err);
    }
}
```
