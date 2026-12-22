# KezarAda.js — getPlayer() (satır 722)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayer(c)
{
    try
    {
        var p = c.getPlayer();
        if (p) return p;
    }
    catch (e1) {}

    try
    {
        var s = c.getSubject();
        if (s && isPlayer(s)) return s;
    }
    catch (e2) {}

    return null;
}
```
