# soldierboy.js — sbCikis() (satır 1247)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sbCikis(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) { p.getStates().setNumber("sb_sarj", 0); p.getStates().setNumber("sb_hb", 0); }
    }
    catch (err) { hataGoster(c, "cikis", err); }
}
```
