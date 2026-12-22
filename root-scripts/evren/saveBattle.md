# evren.js — saveBattle() (satır 846)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveBattle(c, b)
{
    var wars = dget(c, "ev.war", []);

    for (var i = 0; i < wars.length; i++) if (wars[i].id === b.id) wars[i] = b;

    dset(c, "ev.war", wars);
}
```
