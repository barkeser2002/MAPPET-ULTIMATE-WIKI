# athenarpmerkezi2.js — nextTid() (satır 417)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- talepler: depolama
function nextTid(st)
{
    var id = Math.floor(st.getNumber("athena.next"));

    if (id < 1) id = 1;

    st.setNumber("athena.next", id + 1);

    return id;
}
```
