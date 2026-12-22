# evren.js — facOf() (satır 466)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function facOf(c, name)
{
    var st = ST(c), key = "ev.pm." + nk(name);

    if (!st.has(key)) return null;

    return facGet(c, Math.floor(st.getNumber(key)));
}
```
