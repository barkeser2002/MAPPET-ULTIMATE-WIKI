# zihintasi.js — zihinGiris() (satır 1675)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihinGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        p.getStates().setNumber("zt_hb", 0);

        if (kalkanVar(p.getStates())) loopBaslat(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
