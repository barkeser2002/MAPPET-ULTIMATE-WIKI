# amasyalimentalhistory.js — arsivSil() (satır 2658)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function arsivSil(c, id)
{
    var st = SS(c);
    var l = jparse(st.getString("mh_arsiv"), []);
    var y = [];

    for (var i = 0; i < l.length; i++) if (l[i].id !== id) y.push(l[i]);

    st.reset("mh_ars_" + id);
    st.setString("mh_arsiv", JSON.stringify(y));
}
```
