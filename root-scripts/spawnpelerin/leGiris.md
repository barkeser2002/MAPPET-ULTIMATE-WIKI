# spawnpelerin.js — leGiris() (satır 1198)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function leGiris(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        p.getStates().setNumber("lt_hb", 0);
        p.getStates().setNumber("lt_on", 0);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
