# athenaarena.js — nid() (satır 131)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function nid(st, kind)
{
    var k = NS + "n." + kind;
    var id = Math.floor(st.getNumber(k));

    if (id < 1) id = 1;

    st.setNumber(k, id + 1);

    return id;
}
```
