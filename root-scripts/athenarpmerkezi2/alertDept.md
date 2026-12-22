# athenarpmerkezi2.js — alertDept() (satır 405)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Cevrimici personelden ilgili departmandakilere kisa uyari (gelen kutusunu sisirmez)
function alertDept(c, dept, text)
{
    var st = states(c);
    var l = playersOf(c);

    for (var i = 0; i < l.length; i++)
    {
        if (canDept(st, String(l[i].getName()), dept)) say(l[i], "aqua", text);
    }
}
```
