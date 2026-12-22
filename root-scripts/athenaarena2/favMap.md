# athenaarena2.js — favMap() (satır 204)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function favMap(p)
{
    var st = p.getStates(), m = [];

    for (var i = 0; i < ITEMS.length; i++) m.push(st.getNumber("as.fav." + ITEMS[i].id) > 0);

    return m;
}
```
