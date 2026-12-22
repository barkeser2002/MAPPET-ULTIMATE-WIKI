# zihintasi.js — zihinCikis() (satır 1660)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihinCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        hepsiniBirak(c, p, false);
        p.getStates().setNumber("zt_sk", 0);
        p.getStates().setNumber("zt_hb", 0);
    }
    catch (err) { hataGoster(c, "cikis", err); }
}
```
