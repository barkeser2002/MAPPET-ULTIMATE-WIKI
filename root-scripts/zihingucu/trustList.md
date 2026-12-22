# zihingucu.js — trustList() (satır 244)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function trustList(p)
{
    var st = p.getStates();

    if (!st.has("mz.trust")) return [];

    var raw = String(st.getString("mz.trust")), out = [], parts = raw.split(",");

    for (var i = 0; i < parts.length; i++) if (parts[i].length > 0) out.push(parts[i]);

    return out;
}
```
