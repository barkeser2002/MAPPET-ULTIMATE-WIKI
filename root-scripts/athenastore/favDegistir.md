# athenastore.js — favDegistir() (satır 274)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function favDegistir(p, id)
{
    var f = favOku(p);
    var i = f.indexOf(id);

    if (i >= 0) f.splice(i, 1);
    else f.push(id);

    jsonYaz(p.getStates(), ST_FAV, f);

    return i < 0;
}
```
