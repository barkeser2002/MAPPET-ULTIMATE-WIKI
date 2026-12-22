# spawn.js — oyuncuAl() (satır 207)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(c)
{
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) return null;

    return p;
}
```
