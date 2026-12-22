# mask.js — athRoles() (satır 154)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function athRoles(st, uid)
{
    var raw = st.getString(ATH + "r." + uid);

    return (raw === null || raw === undefined || String(raw).length === 0) ? [] : String(raw).split(",");
}
```
