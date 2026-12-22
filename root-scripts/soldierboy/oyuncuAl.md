# soldierboy.js — oyuncuAl() (satır 272)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(c)
{
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) return null;

    return p;
}
```
