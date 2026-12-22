# evren.js — nextId() (satır 360)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function nextId(c, name)
{
    var st = ST(c);

    st.add("ev.seq." + name, 1);

    return Math.floor(st.getNumber("ev.seq." + name));
}
```
