# spatial_interference.js — bolgeGiris() (satır 1816)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mappet Region tetikleyicileri (isteğe bağlı)
function bolgeGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        mappet.set("si_reg_" + String(p.getName()), "1");
        ensureLoop(c);
    }
    catch (err)
    {
        hataBildir(c, "bolgeGiris", err);
    }
}
```
