# zihingucu.js — bondName() (satır 259)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function bondName(p)
{
    var st = p.getStates();

    return st.has("mz.bond") ? String(st.getString("mz.bond")) : "";
}
```
