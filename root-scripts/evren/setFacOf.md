# evren.js — setFacOf() (satır 475)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function setFacOf(c, name, id)
{
    var st = ST(c), key = "ev.pm." + nk(name);

    if (id > 0) st.setNumber(key, id);
    else if (st.has(key)) st.reset(key);
}
```
