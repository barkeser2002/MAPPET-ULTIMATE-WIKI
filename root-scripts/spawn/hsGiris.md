# spawn.js — hsGiris() (satır 1027)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function hsGiris(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        p.getStates().setNumber("hs_hb", 0);
        p.getStates().setNumber("hs_on", 0);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
